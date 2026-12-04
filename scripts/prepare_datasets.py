#!/usr/bin/env python3
"""
PromptForge ATS - Raw Dataset Cleaning & Structuring Pipeline
-------------------------------------------------------------
Reads raw O*NET, ESCO, and Stack Overflow 2025 Developer Survey files
from datasets/raw/ and writes clean, structured JSON files to datasets/processed/:
  - skills.json
  - roles.json
  - learning_resources.json

Zero ML training required: deterministic normalization, filtering, and merging.
"""

import csv
import json
import os
import re
from collections import Counter, defaultdict

csv.field_size_limit(10_000_000)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW_DIR = os.path.join(BASE_DIR, "datasets", "raw")
OUT_DIR = os.path.join(BASE_DIR, "datasets", "processed")
os.makedirs(OUT_DIR, exist_ok=True)


def slugify(text: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return s or "role"


def clean_alias_list(raw_aliases: str) -> list[str]:
    if not raw_aliases:
        return []
    parts = [p.strip() for p in re.split(r"[\n;|]+", raw_aliases) if p.strip()]
    seen = set()
    out = []
    for p in parts:
        low = p.lower()
        if low not in seen and 1 < len(p) <= 60:
            seen.add(low)
            out.append(p)
    return out[:12]


# Canonical alias overrides for common tech skills so resume matching is rock-solid
CANONICAL_ALIASES = {
    "javascript": ["js", "es6", "es6+", "ecmascript"],
    "typescript": ["ts"],
    "python": ["py", "python3"],
    "html/css": ["html", "html5", "css", "css3", "html & css", "html and css"],
    "react": ["react.js", "reactjs", "react 18", "react.js 18"],
    "next.js": ["nextjs", "next"],
    "node.js": ["node", "nodejs", "node js"],
    "express": ["express.js", "expressjs"],
    "vue.js": ["vue", "vuejs"],
    "angular": ["angularjs", "angular 2+"],
    "tailwind css": ["tailwindcss", "tailwind"],
    "mongodb": ["mongo", "mongoose", "mongodb atlas"],
    "postgresql": ["postgres", "psql", "pgvector"],
    "mysql": ["my sql"],
    "microsoft sql server": ["sql server", "mssql", "t-sql"],
    "amazon web services (aws)": ["aws", "amazon web services", "ec2", "s3", "lambda"],
    "google cloud": ["gcp", "google cloud platform"],
    "microsoft azure": ["azure"],
    "docker": ["dockerfile", "docker compose", "containers"],
    "kubernetes": ["k8s"],
    "bash/shell (all shells)": ["bash", "shell", "zsh", "shell scripting"],
    "c#": ["csharp", "c-sharp", ".net", "dotnet"],
    "c++": ["cpp"],
    "asp.net core": ["aspnet core", "asp.net"],
    "git": ["github", "gitlab", "bitbucket", "version control"],
    "ci/cd": ["github actions", "jenkins", "gitlab ci", "continuous integration"],
    "rest api": ["restful api", "restful apis", "rest", "rest apis"],
    "graphql": ["gql", "apollo graphql"],
    "redis": ["redis cache"],
    "jest": ["vitest", "unit testing", "react testing library"],
    "openai": ["gpt", "gpt-4", "chatgpt api", "llm"],
    "gemini": ["google gemini", "gemini api"],
    "fastapi": ["fast api"],
    "spring boot": ["spring", "java spring"],
    "ruby on rails": ["rails", "ror"],
    "go": ["golang"],
}


def canonical_skill_key(name: str) -> str:
    low = name.strip().lower()
    for canon, aliases in CANONICAL_ALIASES.items():
        if low == canon or low in aliases:
            return canon
    return low


def load_stackoverflow_2025():
    """Parse SO 2025 survey for global tech weights and per-DevType tech stacks."""
    so_path = os.path.join(RAW_DIR, "stackoverflow", "survey_results_public.csv")
    tech_cols = {
        "LanguageHaveWorkedWith": "language",
        "DatabaseHaveWorkedWith": "database",
        "WebframeHaveWorkedWith": "framework",
        "PlatformHaveWorkedWith": "cloud_tool",
        "AIModelsHaveWorkedWith": "ai_model",
    }

    total_respondents = 0
    global_counts = Counter()
    skill_categories = {}
    devtype_counts = Counter()
    devtype_skill_counts = defaultdict(Counter)

    with open(so_path, encoding="utf-8-sig", errors="replace") as f:
        reader = csv.DictReader(f)
        for row in reader:
            total_respondents += 1
            raw_dt = row.get("DevType", "")
            dev_types = [
                d.strip()
                for d in raw_dt.split(";")
                if d.strip() and d.strip() != "NA"
            ]
            for dt in dev_types:
                devtype_counts[dt] += 1

            row_skills = []
            for col, cat in tech_cols.items():
                val = row.get(col, "")
                if not val or val == "NA":
                    continue
                for item in val.split(";"):
                    s = item.strip()
                    if not s:
                        continue
                    global_counts[s] += 1
                    skill_categories.setdefault(s, cat)
                    row_skills.append(s)

            for dt in dev_types:
                for s in row_skills:
                    devtype_skill_counts[dt][s] += 1

    print(f"Stack Overflow 2025: {total_respondents} rows, {len(global_counts)} unique technologies")
    return total_respondents, global_counts, skill_categories, devtype_counts, devtype_skill_counts


def load_onet():
    """Load O*NET tech occupations, software skills, and RIASEC career interest scores."""
    with open(os.path.join(RAW_DIR, "onet", "occupation_data.json"), encoding="utf-8") as f:
        occ_rows = json.load(f)["row"]

    with open(os.path.join(RAW_DIR, "onet", "software_skills.json"), encoding="utf-8") as f:
        soft_rows = json.load(f)["row"]

    with open(os.path.join(RAW_DIR, "onet", "career_interest_types.json"), encoding="utf-8") as f:
        riasec_rows = json.load(f)["row"]

    tech_prefixes = ("15-", "11-3021", "17-2061")
    onet_roles = {}
    for r in occ_rows:
        code = r["onetsoc_code"]
        if code.startswith(tech_prefixes):
            onet_roles[code] = {
                "code": code,
                "title": r["title"],
                "description": r["description"],
                "software": [],
                "hotTech": [],
                "riasec": {},
            }

    for r in soft_rows:
        code = r["onetsoc_code"]
        if code not in onet_roles:
            continue
        example = (r.get("workplace_example") or "").strip()
        if not example:
            continue
        if example not in onet_roles[code]["software"]:
            onet_roles[code]["software"].append(example)
        if r.get("hot_technology") == "Y" and example not in onet_roles[code]["hotTech"]:
            onet_roles[code]["hotTech"].append(example)

    for r in riasec_rows:
        code = r["onetsoc_code"]
        if code not in onet_roles:
            continue
        if r.get("scale_id") == "OI":
            onet_roles[code]["riasec"][r["element_name"]] = round(float(r["data_value"]), 2)

    print(f"O*NET: {len(onet_roles)} tech occupations loaded")
    return onet_roles


def load_esco():
    """Load ESCO ICT occupations, digital skills, and occupation-skill relations."""
    esco_dir = os.path.join(RAW_DIR, "esco")

    digital_skills = {}
    with open(os.path.join(esco_dir, "digitalSkillsCollection_en.csv"), encoding="utf-8") as f:
        for r in csv.DictReader(f):
            uri = r["conceptUri"].strip()
            label = r["preferredLabel"].strip()
            digital_skills[uri] = {
                "uri": uri,
                "name": label,
                "aliases": clean_alias_list(r.get("altLabels", "")),
                "skillType": r.get("skillType", "skill/competence"),
                "description": (r.get("description") or "").strip(),
            }

    all_skills_map = {}
    with open(os.path.join(esco_dir, "skills_en.csv"), encoding="utf-8") as f:
        for r in csv.DictReader(f):
            uri = r["conceptUri"].strip()
            all_skills_map[uri] = {
                "uri": uri,
                "name": r["preferredLabel"].strip(),
                "aliases": clean_alias_list(r.get("altLabels", "")),
                "skillType": r.get("skillType", "skill/competence"),
                "description": (r.get("definition") or r.get("scopeNote") or "").strip(),
            }

    esco_roles = {}
    with open(os.path.join(esco_dir, "occupations_en.csv"), encoding="utf-8") as f:
        for r in csv.DictReader(f):
            isco = (r.get("iscoGroup") or "").strip()
            if not isco.startswith(("25", "35", "133")):
                continue
            uri = r["conceptUri"].strip()
            esco_roles[uri] = {
                "uri": uri,
                "iscoGroup": isco,
                "title": r["preferredLabel"].strip(),
                "aliases": clean_alias_list(r.get("altLabels", "")),
                "description": (r.get("definition") or r.get("scopeNote") or "").strip(),
                "essential": [],
                "optional": [],
            }

    with open(os.path.join(esco_dir, "occupationSkillRelations_en.csv"), encoding="utf-8") as f:
        for r in csv.DictReader(f):
            occ_uri = r["occupationUri"].strip()
            if occ_uri not in esco_roles:
                continue
            skill_label = r["skillLabel"].strip()
            rel_type = r["relationType"].strip().lower()
            if rel_type == "essential":
                if skill_label not in esco_roles[occ_uri]["essential"]:
                    esco_roles[occ_uri]["essential"].append(skill_label)
            else:
                if skill_label not in esco_roles[occ_uri]["optional"]:
                    esco_roles[occ_uri]["optional"].append(skill_label)

    print(f"ESCO: {len(esco_roles)} ICT occupations, {len(digital_skills)} digital skills")
    return esco_roles, digital_skills, all_skills_map


def infer_category(title: str) -> str:
    t = title.lower()
    if any(k in t for k in ["full stack", "full-stack", "mern"]):
        return "Full-Stack"
    if any(k in t for k in ["front-end", "frontend", "react", "ui ", "web developer", "web designer"]):
        return "Frontend & Web"
    if any(k in t for k in ["back-end", "backend", "api", "node"]):
        return "Backend"
    if any(k in t for k in ["ai", "machine learning", "data scientist", "data engineer", "analytics", "bi ", "data warehouse", "research scientist"]):
        return "Data & AI"
    if any(k in t for k in ["devops", "cloud", "sre", "platform", "infrastructure", "system admin", "network"]):
        return "Cloud & DevOps"
    if any(k in t for k in ["security", "cyber", "forensic", "infosec"]):
        return "Cybersecurity"
    if any(k in t for k in ["mobile", "android", "ios", "embedded"]):
        return "Mobile & Embedded"
    if any(k in t for k in ["qa", "test"]):
        return "QA & Testing"
    if any(k in t for k in ["database", "dba"]):
        return "Database"
    if any(k in t for k in ["manager", "architect", "director", "chief", "lead"]):
        return "Architecture & Leadership"
    return "Software Engineering"


def map_role_to_so_devtype(title: str) -> str | None:
    t = title.lower()
    if "full" in t and "stack" in t or "mern" in t:
        return "Developer, full-stack"
    if "front" in t or "ui " in t or "web developer" in t:
        return "Developer, front-end"
    if "back" in t:
        return "Developer, back-end"
    if "mobile" in t or "android" in t or "ios" in t:
        return "Developer, mobile"
    if "devops" in t:
        return "DevOps engineer or professional"
    if "cloud" in t:
        return "Cloud infrastructure engineer"
    if "data scientist" in t:
        return "Data scientist"
    if "data engineer" in t or "warehouse" in t:
        return "Data engineer"
    if "ai" in t or "machine learning" in t or "computer vision" in t:
        return "AI/ML engineer"
    if "security" in t or "cyber" in t or "forensic" in t:
        return "Cybersecurity or InfoSec professional"
    if "database" in t:
        return "Database administrator or engineer"
    if "test" in t or "qa" in t:
        return "Developer, QA or test"
    if "architect" in t:
        return "Architect, software or solutions"
    if "embedded" in t:
        return "Developer, embedded applications or devices"
    if "game" in t:
        return "Developer, game or graphics"
    if "manager" in t:
        return "Engineering manager"
    if "system" in t and "admin" in t:
        return "System administrator"
    if "support" in t or "help desk" in t:
        return "Support engineer or analyst"
    if "software" in t or "programmer" in t or "developer" in t:
        return "Developer, full-stack"
    return None


def map_role_to_onet(title: str, onet_roles: dict):
    t = title.lower()
    if "security" in t or "cyber" in t or "forensic" in t:
        return onet_roles.get("15-1212.00")
    if "data scientist" in t or "ai" in t or "machine learning" in t:
        return onet_roles.get("15-2051.00") or onet_roles.get("15-1221.00")
    if "database" in t or "data warehouse" in t or "data engineer" in t:
        return onet_roles.get("15-1243.00") or onet_roles.get("15-1242.00")
    if "web" in t or "front" in t or "ui" in t:
        return onet_roles.get("15-1254.00") or onet_roles.get("15-1255.00")
    if "network" in t or "cloud" in t or "system admin" in t or "devops" in t:
        return onet_roles.get("15-1244.00") or onet_roles.get("15-1241.00")
    if "qa" in t or "test" in t:
        return onet_roles.get("15-1253.00")
    if "manager" in t or "director" in t:
        return onet_roles.get("11-3021.00")
    if "support" in t or "help desk" in t:
        return onet_roles.get("15-1232.00")
    return onet_roles.get("15-1252.00")


def build_skills_catalog(total_so, so_counts, so_cats, digital_skills, onet_roles):
    """Build unified skills.json combining SO 2025 + ESCO Digital Skills + O*NET software."""
    catalog = {}

    def ensure_skill(name, category="technical", source="curated"):
        canon = canonical_skill_key(name)
        if len(canon) < 2 or len(canon) > 55:
            return None
        if canon not in catalog:
            display = name.strip()
            # Clean nicer display names for SO keys
            if canon == "amazon web services (aws)":
                display = "AWS"
            elif canon == "bash/shell (all shells)":
                display = "Bash / Shell"
            elif canon == "html/css":
                display = "HTML & CSS"
            catalog[canon] = {
                "key": canon,
                "name": display,
                "category": category,
                "aliases": list(dict.fromkeys([canon, display.lower()] + CANONICAL_ALIASES.get(canon, []))),
                "demandWeight": 0.0,
                "soMentions": 0,
                "isHotTech": False,
                "sources": [],
                "description": "",
            }
        if source not in catalog[canon]["sources"]:
            catalog[canon]["sources"].append(source)
        return catalog[canon]

    # 1. Stack Overflow 2025 technologies (highest signal)
    for raw_name, count in so_counts.items():
        if count < 40:
            continue
        cat = so_cats.get(raw_name, "technical")
        entry = ensure_skill(raw_name, category=cat, source="stackoverflow-2025")
        if entry:
            entry["soMentions"] += count
            entry["demandWeight"] = round(min(1.0, entry["soMentions"] / max(total_so * 0.45, 1)), 3)
            if raw_name.lower() not in entry["aliases"]:
                entry["aliases"].append(raw_name.lower())

    # 2. Core industry skills that complement SO 2025
    core_extras = [
        ("Tailwind CSS", "framework", ["tailwind", "tailwindcss"]),
        ("REST API", "architecture", ["restful api", "restful apis", "rest", "rest apis"]),
        ("JWT", "security", ["json web token", "json web tokens"]),
        ("OAuth2", "security", ["oauth", "oauth 2.0"]),
        ("Git", "tooling", ["git", "github", "gitlab", "bitbucket"]),
        ("CI/CD", "devops", ["github actions", "jenkins", "gitlab ci", "ci cd"]),
        ("Redux", "framework", ["redux toolkit", "rtk"]),
        ("Zustand", "framework", ["zustand"]),
        ("Jest", "testing", ["react testing library", "vitest", "unit testing"]),
        ("Cypress", "testing", ["playwright", "e2e testing"]),
        ("Microservices", "architecture", ["microservice", "distributed systems"]),
        ("System Design", "architecture", ["architecture", "scalability"]),
        ("Agile", "methodology", ["scrum", "kanban"]),
        ("LangChain", "ai_framework", ["langchain", "rag", "vector database"]),
        ("Linux", "platform", ["ubuntu", "debian", "unix"]),
    ]
    for name, cat, aliases in core_extras:
        entry = ensure_skill(name, category=cat, source="promptforge-core")
        if entry:
            for a in aliases:
                if a not in entry["aliases"]:
                    entry["aliases"].append(a)
            entry["demandWeight"] = max(entry["demandWeight"], 0.45)

    # 3. ESCO Digital Skills (enriches descriptions and aliases; keep crisp technical terms)
    for uri, ds in digital_skills.items():
        s_name = ds["name"]
        if len(s_name) > 40 or s_name.lower().startswith(("use ", "manage ", "apply ", "create ", "perform ")):
            continue
        entry = ensure_skill(s_name, category="digital_skill", source="esco")
        if entry:
            if not entry["description"] and ds["description"]:
                entry["description"] = ds["description"][:260]
            for a in ds["aliases"]:
                al = a.lower()
                if (
                    3 <= len(al) <= 35
                    and al not in {"mocha", "sequel", "live script"}
                    and al not in entry["aliases"]
                ):
                    entry["aliases"].append(al)

    # 4. O*NET Hot Software Skills for tech occupations
    onet_soft_counter = Counter()
    onet_hot = set()
    for r in onet_roles.values():
        for sw in r["software"]:
            onet_soft_counter[sw] += 1
        for hw in r["hotTech"]:
            onet_hot.add(hw.lower())

    for sw, freq in onet_soft_counter.most_common(180):
        if len(sw) > 40:
            continue
        entry = ensure_skill(sw, category="onet_software", source="onet")
        if entry:
            if sw.lower() in onet_hot:
                entry["isHotTech"] = True
                entry["demandWeight"] = max(entry["demandWeight"], 0.35)

    skills_list = sorted(
        catalog.values(),
        key=lambda x: (x["demandWeight"], 1 if x["isHotTech"] else 0, len(x["sources"])),
        reverse=True,
    )
    print(f"Unified skills catalog: {len(skills_list)} skills")
    return skills_list


def build_roles_catalog(total_so, devtype_counts, devtype_skills, onet_roles, esco_roles, skills_lookup):
    """Build curated + O*NET + ESCO + SO 2025 tech roles benchmark catalog."""
    roles = []
    seen_slugs = set()

    def top_so_skills_for_devtype(dt: str, limit: int = 16):
        if not dt or dt not in devtype_skills:
            return []
        total_dt = max(devtype_counts.get(dt, 1), 1)
        out = []
        for raw_skill, cnt in devtype_skills[dt].most_common(40):
            canon = canonical_skill_key(raw_skill)
            if canon in skills_lookup:
                pct = round((cnt / total_dt) * 100, 1)
                out.append({"skill": skills_lookup[canon]["name"], "key": canon, "adoptionPct": pct})
            if len(out) >= limit:
                break
        return out

    def riasec_summary(onet_obj):
        if not onet_obj or not onet_obj.get("riasec"):
            return {"scores": {"Investigative": 5.8, "Conventional": 4.9, "Realistic": 4.4}, "topInterests": ["Investigative", "Conventional", "Realistic"]}
        scores = onet_obj["riasec"]
        top = [k for k, _ in sorted(scores.items(), key=lambda x: x[1], reverse=True)[:3]]
        return {"scores": scores, "topInterests": top}

    # 1. Flagship Curated Industry Roles (aligned directly with SO 2025 + O*NET)
    curated_specs = [
        {
            "title": "Full Stack MERN Developer",
            "aliases": ["MERN Stack Developer", "Full-Stack JavaScript Developer", "Full Stack Engineer"],
            "soDevType": "Developer, full-stack",
            "onetCode": "15-1252.00",
            "essential": ["JavaScript", "TypeScript", "React", "Node.js", "Express", "MongoDB", "HTML & CSS", "REST API", "Git", "Tailwind CSS"],
            "optional": ["Next.js", "Docker", "Redis", "AWS", "Jest", "GraphQL", "CI/CD", "Redux"],
            "description": "Designs and builds end-to-end web applications using MongoDB, Express.js, React, and Node.js with modern responsive UIs and scalable REST/GraphQL APIs.",
        },
        {
            "title": "Senior Frontend Engineer (React)",
            "aliases": ["Frontend Developer", "React Developer", "UI Engineer", "Web Developer"],
            "soDevType": "Developer, front-end",
            "onetCode": "15-1254.00",
            "essential": ["React", "TypeScript", "JavaScript", "HTML & CSS", "Tailwind CSS", "Next.js", "Git", "REST API"],
            "optional": ["Vite", "Redux", "Zustand", "Jest", "Cypress", "GraphQL", "Webpack", "CI/CD"],
            "description": "Architects accessible, high-performance user interfaces, design systems, and state management layers in React, TypeScript, and modern CSS.",
        },
        {
            "title": "Backend Engineer (Node.js)",
            "aliases": ["Node.js Developer", "Backend Developer", "API Engineer"],
            "soDevType": "Developer, back-end",
            "onetCode": "15-1252.00",
            "essential": ["Node.js", "TypeScript", "JavaScript", "Express", "PostgreSQL", "MongoDB", "REST API", "Docker", "Git"],
            "optional": ["Redis", "AWS", "Kubernetes", "GraphQL", "Microservices", "JWT", "CI/CD", "Jest"],
            "description": "Builds high-throughput APIs, authentication layers, database schemas, and distributed backend services.",
        },
        {
            "title": "AI / ML Engineer",
            "aliases": ["Machine Learning Engineer", "AI Engineer", "LLM Engineer", "Applied AI Developer"],
            "soDevType": "AI/ML engineer",
            "onetCode": "15-2051.00",
            "essential": ["Python", "FastAPI", "PostgreSQL", "Docker", "Git", "OpenAI", "Gemini", "LangChain"],
            "optional": ["React", "TypeScript", "AWS", "Google Cloud", "Kubernetes", "Redis", "REST API"],
            "description": "Builds production machine learning pipelines, RAG architectures, LLM integrations, and intelligent API backends.",
        },
        {
            "title": "Data Engineer",
            "aliases": ["Analytics Engineer", "ETL Developer", "Big Data Engineer"],
            "soDevType": "Data engineer",
            "onetCode": "15-1243.00",
            "essential": ["Python", "SQL", "PostgreSQL", "Docker", "AWS", "Git"],
            "optional": ["BigQuery", "Snowflake", "Redis", "Kubernetes", "Linux", "CI/CD"],
            "description": "Architects reliable data pipelines, warehouse schemas, and scalable ingestion workflows.",
        },
        {
            "title": "DevOps & Cloud Engineer",
            "aliases": ["Site Reliability Engineer", "SRE", "Platform Engineer", "Cloud Infrastructure Engineer"],
            "soDevType": "DevOps engineer or professional",
            "onetCode": "15-1244.00",
            "essential": ["Docker", "Kubernetes", "AWS", "Linux", "Bash / Shell", "CI/CD", "Git"],
            "optional": ["Terraform", "Microsoft Azure", "Google Cloud", "Python", "Go", "PostgreSQL", "Nginx"],
            "description": "Automates cloud infrastructure, CI/CD pipelines, container orchestration, observability, and production reliability.",
        },
        {
            "title": "Cybersecurity Analyst",
            "aliases": ["Information Security Analyst", "Security Engineer", "AppSec Engineer"],
            "soDevType": "Cybersecurity or InfoSec professional",
            "onetCode": "15-1212.00",
            "essential": ["Linux", "Python", "Bash / Shell", "AWS", "Git", "JWT", "OAuth2"],
            "optional": ["Docker", "Kubernetes", "SQL", "CI/CD", "Go"],
            "description": "Safeguards cloud infrastructure, networks, and applications through threat modeling, vulnerability management, and secure engineering.",
        },
        {
            "title": "QA / Test Automation Engineer",
            "aliases": ["SDET", "Software Tester", "Quality Assurance Engineer"],
            "soDevType": "Developer, QA or test",
            "onetCode": "15-1253.00",
            "essential": ["JavaScript", "TypeScript", "Python", "Jest", "Cypress", "Git", "CI/CD", "REST API"],
            "optional": ["Docker", "SQL", "React", "Node.js", "Linux"],
            "description": "Designs automated end-to-end, integration, and API test suites integrated into continuous delivery pipelines.",
        },
    ]

    for spec in curated_specs:
        slug = slugify(spec["title"])
        seen_slugs.add(slug)
        onet_obj = onet_roles.get(spec["onetCode"])
        dt = spec["soDevType"]
        roles.append({
            "slug": slug,
            "title": spec["title"],
            "aliases": spec["aliases"],
            "category": infer_category(spec["title"]),
            "description": spec["description"],
            "onetCode": spec["onetCode"],
            "escoUri": None,
            "soDevType": dt,
            "soRespondentCount": devtype_counts.get(dt, 0),
            "riasec": riasec_summary(onet_obj),
            "essentialSkills": [canonical_skill_key(s) for s in spec["essential"]],
            "optionalSkills": [canonical_skill_key(s) for s in spec["optional"]],
            "topMarketStack": top_so_skills_for_devtype(dt, 14),
            "source": "curated+onet+so2025",
        })

    # 2. Add O*NET tech occupations
    for code, r in onet_roles.items():
        slug = slugify(r["title"])
        if slug in seen_slugs:
            continue
        seen_slugs.add(slug)
        dt = map_role_to_so_devtype(r["title"])
        top_stack = top_so_skills_for_devtype(dt, 12)
        essential = [s["key"] for s in top_stack[:7]]
        optional = [s["key"] for s in top_stack[7:12]]
        # Include matching O*NET hot tech keys if in skill catalog
        for hw in r["hotTech"]:
            ck = canonical_skill_key(hw)
            if ck in skills_lookup and ck not in essential and len(essential) < 10:
                essential.append(ck)

        roles.append({
            "slug": slug,
            "title": r["title"],
            "aliases": [],
            "category": infer_category(r["title"]),
            "description": r["description"][:400],
            "onetCode": code,
            "escoUri": None,
            "soDevType": dt,
            "soRespondentCount": devtype_counts.get(dt, 0) if dt else 0,
            "riasec": riasec_summary(r),
            "essentialSkills": essential,
            "optionalSkills": optional,
            "topMarketStack": top_stack,
            "source": "onet+so2025",
        })

    # 3. Add ESCO ICT occupations (enriched with O*NET RIASEC + SO 2025 market stack)
    for uri, er in esco_roles.items():
        title_clean = er["title"][0].upper() + er["title"][1:] if er["title"] else ""
        slug = slugify(title_clean)
        if not title_clean or slug in seen_slugs:
            continue
        seen_slugs.add(slug)
        dt = map_role_to_so_devtype(title_clean)
        onet_match = map_role_to_onet(title_clean, onet_roles)
        top_stack = top_so_skills_for_devtype(dt, 10)

        essential = []
        for s in er["essential"]:
            ck = canonical_skill_key(s)
            if ck in skills_lookup and ck not in essential:
                essential.append(ck)
        for s in top_stack[:6]:
            if s["key"] not in essential:
                essential.append(s["key"])

        optional = []
        for s in er["optional"]:
            ck = canonical_skill_key(s)
            if ck in skills_lookup and ck not in essential and ck not in optional:
                optional.append(ck)
        for s in top_stack[6:10]:
            if s["key"] not in essential and s["key"] not in optional:
                optional.append(s["key"])

        roles.append({
            "slug": slug,
            "title": title_clean,
            "aliases": er["aliases"][:6],
            "category": infer_category(title_clean),
            "description": (er["description"] or (onet_match["description"] if onet_match else ""))[:400],
            "onetCode": onet_match["code"] if onet_match else None,
            "escoUri": uri,
            "soDevType": dt,
            "soRespondentCount": devtype_counts.get(dt, 0) if dt else 0,
            "riasec": riasec_summary(onet_match),
            "essentialSkills": essential[:12],
            "optionalSkills": optional[:10],
            "topMarketStack": top_stack,
            "source": "esco+onet+so2025",
        })

    print(f"Unified roles catalog: {len(roles)} tech roles")
    return roles


def build_learning_resources():
    """Structured upskilling & project roadmap resources keyed by canonical skill key."""
    resources = [
        {
            "skillKey": "react",
            "skillName": "React",
            "priority": "Core Frontend",
            "estimatedHours": 18,
            "docsUrl": "https://react.dev/learn",
            "topics": ["Hooks & Custom Hooks", "State & Context", "Performance Memoization", "Server Components"],
            "projectIdea": "Build an interactive dashboard with optimistic UI updates and filtered data tables.",
        },
        {
            "skillKey": "typescript",
            "skillName": "TypeScript",
            "priority": "High Demand",
            "estimatedHours": 14,
            "docsUrl": "https://www.typescriptlang.org/docs/",
            "topics": ["Generics & Utility Types", "Discriminated Unions", "API Response Typing", "Strict Mode"],
            "projectIdea": "Migrate an existing React + Express API project to end-to-end shared TypeScript interfaces.",
        },
        {
            "skillKey": "node.js",
            "skillName": "Node.js",
            "priority": "Core Backend",
            "estimatedHours": 16,
            "docsUrl": "https://nodejs.org/en/docs",
            "topics": ["Event Loop & Async Streams", "Middleware Patterns", "File & Buffer Handling", "Error Boundaries"],
            "projectIdea": "Build a file-streaming upload service with rate limiting and structured logging.",
        },
        {
            "skillKey": "express",
            "skillName": "Express",
            "priority": "Core Backend",
            "estimatedHours": 10,
            "docsUrl": "https://expressjs.com/",
            "topics": ["Router Modularization", "JWT Auth Middleware", "Multer Uploads", "Centralized Error Handling"],
            "projectIdea": "Create a modular REST API with RBAC permissions, pagination, and input validation.",
        },
        {
            "skillKey": "mongodb",
            "skillName": "MongoDB",
            "priority": "Core Database",
            "estimatedHours": 12,
            "docsUrl": "https://www.mongodb.com/docs/",
            "topics": ["Mongoose Schemas & Indexes", "Aggregation Pipelines", "Atlas Search", "Schema Design"],
            "projectIdea": "Model relational vs embedded collections and add compound indexes for fast dashboard queries.",
        },
        {
            "skillKey": "postgresql",
            "skillName": "PostgreSQL",
            "priority": "Top Market DB",
            "estimatedHours": 15,
            "docsUrl": "https://www.postgresql.org/docs/",
            "topics": ["Joins & CTEs", "B-Tree & GIN Indexes", "Transactions & ACID", "Query EXPLAIN"],
            "projectIdea": "Design a normalized multi-tenant schema and benchmark indexed vs unindexed queries.",
        },
        {
            "skillKey": "docker",
            "skillName": "Docker",
            "priority": "Essential DevOps",
            "estimatedHours": 10,
            "docsUrl": "https://docs.docker.com/get-started/",
            "topics": ["Multi-stage Dockerfiles", "Docker Compose", "Container Networking", "Image Size Optimization"],
            "projectIdea": "Containerize your MERN frontend, Express API, and MongoDB using a single docker-compose.yml.",
        },
        {
            "skillKey": "kubernetes",
            "skillName": "Kubernetes",
            "priority": "Cloud Scale",
            "estimatedHours": 20,
            "docsUrl": "https://kubernetes.io/docs/home/",
            "topics": ["Pods, Deployments & Services", "ConfigMaps & Secrets", "Ingress", "Autoscaling (HPA)"],
            "projectIdea": "Deploy a 2-service Node/React app locally with Minikube or kind and configure rolling updates.",
        },
        {
            "skillKey": "amazon web services (aws)",
            "skillName": "AWS",
            "priority": "Cloud Standard",
            "estimatedHours": 20,
            "docsUrl": "https://docs.aws.amazon.com/",
            "topics": ["IAM Least Privilege", "S3 Pre-signed URLs", "EC2 & ECS", "Serverless Lambda"],
            "projectIdea": "Store resume PDFs securely in S3 with pre-signed URLs and deploy your API behind HTTPS.",
        },
        {
            "skillKey": "next.js",
            "skillName": "Next.js",
            "priority": "Modern Full-Stack",
            "estimatedHours": 14,
            "docsUrl": "https://nextjs.org/docs",
            "topics": ["App Router & SSR", "Server Actions", "Route Handlers", "Metadata & SEO"],
            "projectIdea": "Build an SSR-powered job board with dynamic metadata and edge-cached listings.",
        },
        {
            "skillKey": "tailwind css",
            "skillName": "Tailwind CSS",
            "priority": "UI Productivity",
            "estimatedHours": 6,
            "docsUrl": "https://tailwindcss.com/docs",
            "topics": ["Responsive Grid & Flex", "Design Tokens", "Dark Mode Architecture", "Accessible States"],
            "projectIdea": "Implement a reusable component kit (modals, badges, tables) with consistent spacing tokens.",
        },
        {
            "skillKey": "redis",
            "skillName": "Redis",
            "priority": "Performance",
            "estimatedHours": 8,
            "docsUrl": "https://redis.io/docs/",
            "topics": ["Cache-Aside Pattern", "TTL Expiration", "Rate Limiting", "Pub/Sub Queues"],
            "projectIdea": "Add Redis caching and sliding-window API rate limiting to your Express endpoints.",
        },
        {
            "skillKey": "graphql",
            "skillName": "GraphQL",
            "priority": "API Architecture",
            "estimatedHours": 10,
            "docsUrl": "https://graphql.org/learn/",
            "topics": ["Schemas & Resolvers", "DataLoader N+1 Fix", "Mutations", "Client Caching"],
            "projectIdea": "Expose a typed GraphQL endpoint alongside REST for nested portfolio/analytics queries.",
        },
        {
            "skillKey": "jest",
            "skillName": "Jest & Testing",
            "priority": "Code Quality",
            "estimatedHours": 10,
            "docsUrl": "https://jestjs.io/docs/getting-started",
            "topics": ["Unit & Integration Tests", "Mocking Modules", "Supertest API Suites", "Coverage Targets"],
            "projectIdea": "Write automated integration tests covering auth, file upload, and scoring endpoints.",
        },
        {
            "skillKey": "ci/cd",
            "skillName": "CI/CD (GitHub Actions)",
            "priority": "Engineering Workflow",
            "estimatedHours": 6,
            "docsUrl": "https://docs.github.com/en/actions",
            "topics": ["Automated Lint & Build", "Test Pipelines", "Environment Secrets", "Docker Image Push"],
            "projectIdea": "Add a `.github/workflows/ci.yml` that runs tests and Vite production builds on every push.",
        },
        {
            "skillKey": "python",
            "skillName": "Python",
            "priority": "AI & Data Standard",
            "estimatedHours": 16,
            "docsUrl": "https://docs.python.org/3/",
            "topics": ["AsyncIO & Type Hints", "Virtual Environments", "Data Parsing", "FastAPI Services"],
            "projectIdea": "Build a clean CLI data pipeline or FastAPI microservice for document text extraction.",
        },
        {
            "skillKey": "fastapi",
            "skillName": "FastAPI",
            "priority": "Python API",
            "estimatedHours": 10,
            "docsUrl": "https://fastapi.tiangolo.com/",
            "topics": ["Pydantic Validation", "OpenAPI Docs", "Async Endpoints", "Dependency Injection"],
            "projectIdea": "Create a typed Python AI microservice consumed by your Node/React frontend.",
        },
        {
            "skillKey": "langchain",
            "skillName": "LangChain & RAG",
            "priority": "AI Integration",
            "estimatedHours": 14,
            "docsUrl": "https://python.langchain.com/docs/introduction/",
            "topics": ["Embeddings & Chunking", "Vector Retrieval", "Structured Outputs", "Evaluation"],
            "projectIdea": "Build a grounded Q&A assistant over PDF documents with citation links.",
        },
    ]
    return resources


def main():
    print("Starting PromptForge ATS dataset pipeline...")
    total_so, so_counts, so_cats, devtype_counts, devtype_skills = load_stackoverflow_2025()
    onet_roles = load_onet()
    esco_roles, digital_skills, _ = load_esco()

    skills_list = build_skills_catalog(total_so, so_counts, so_cats, digital_skills, onet_roles)
    skills_lookup = {s["key"]: s for s in skills_list}

    roles_list = build_roles_catalog(total_so, devtype_counts, devtype_skills, onet_roles, esco_roles, skills_lookup)
    learning_resources = build_learning_resources()

    skills_out = os.path.join(OUT_DIR, "skills.json")
    roles_out = os.path.join(OUT_DIR, "roles.json")
    learn_out = os.path.join(OUT_DIR, "learning_resources.json")

    with open(skills_out, "w", encoding="utf-8") as f:
        json.dump(skills_list, f, indent=2, ensure_ascii=False)

    with open(roles_out, "w", encoding="utf-8") as f:
        json.dump(roles_list, f, indent=2, ensure_ascii=False)

    with open(learn_out, "w", encoding="utf-8") as f:
        json.dump(learning_resources, f, indent=2, ensure_ascii=False)

    print(f"Done! Written:")
    print(f"  - {skills_out} ({len(skills_list)} skills)")
    print(f"  - {roles_out} ({len(roles_list)} roles)")
    print(f"  - {learn_out} ({len(learning_resources)} learning paths)")


if __name__ == "__main__":
    main()
