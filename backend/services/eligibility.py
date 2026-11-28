import json
from pathlib import Path
from typing import Any

SCHEMES_FILE = Path(__file__).resolve().parent.parent / "data" / "schemes.json"


def load_schemes() -> list[dict]:
    with open(SCHEMES_FILE, "r", encoding="utf-8") as f:
        return json.load(f)["schemes"]


def evaluate_scheme(scheme: dict, profile: dict[str, Any]) -> dict:
    """Evaluate a single scheme using its JSON eligibility_rules (no hard-coded per-scheme if/else)."""
    rules = scheme.get("eligibility_rules", {})
    matched_reasons: list[str] = []
    failed_reasons: list[str] = []
    missing_fields: list[str] = []

    if "age_min" in rules:
        age = profile.get("age")
        if age is None or age == "":
            missing_fields.append("age")
        else:
            age_val = int(age)
            if age_val < rules["age_min"]:
                failed_reasons.append(f"Minimum age is {rules['age_min']} (provided: {age_val}).")
            else:
                matched_reasons.append(f"Age {age_val} meets minimum {rules['age_min']}.")

    if "age_max" in rules:
        age = profile.get("age")
        if age is None or age == "":
            if "age" not in missing_fields:
                missing_fields.append("age")
        else:
            age_val = int(age)
            if age_val > rules["age_max"]:
                failed_reasons.append(f"Maximum age is {rules['age_max']} (provided: {age_val}).")
            else:
                matched_reasons.append(f"Age {age_val} is within maximum {rules['age_max']}.")

    if "max_income" in rules:
        income = profile.get("income")
        if income is None or income == "":
            missing_fields.append("income")
        else:
            inc_val = int(income)
            if inc_val > rules["max_income"]:
                failed_reasons.append(f"Annual household income ₹{inc_val:,} exceeds limit ₹{rules['max_income']:,}.")
            else:
                matched_reasons.append(f"Annual income ₹{inc_val:,} is within ₹{rules['max_income']:,}.")

    if "occupations" in rules:
        occ = (profile.get("occupation") or "").strip().lower()
        if not occ:
            missing_fields.append("occupation")
        elif occ not in [o.lower() for o in rules["occupations"]]:
            failed_reasons.append(f"Requires occupation in {', '.join(rules['occupations'])} (provided: {occ}).")
        else:
            matched_reasons.append(f"Occupation '{occ}' matches scheme criteria.")

    if "states" in rules:
        st = (profile.get("state") or "").strip().lower()
        if not st:
            missing_fields.append("state")
        elif st not in [s.lower() for s in rules["states"]]:
            failed_reasons.append(f"Available in {', '.join(rules['states'])} (provided: {profile.get('state')}).")
        else:
            matched_reasons.append(f"State '{profile.get('state')}' is covered.")

    if rules.get("land_required"):
        has_land = profile.get("has_land")
        if has_land is None or has_land == "":
            missing_fields.append("has_land")
        elif not bool(has_land) or str(has_land).lower() == "false":
            failed_reasons.append("Requires agricultural land ownership record.")
        else:
            matched_reasons.append("Has agricultural land record.")

    if "gender" in rules:
        g = (profile.get("gender") or "").strip().lower()
        if not g:
            missing_fields.append("gender")
        elif g != rules["gender"].lower():
            failed_reasons.append(f"Scheme is specifically for {rules['gender']} applicants.")
        else:
            matched_reasons.append(f"Gender '{g}' matches.")

    if "disability_min_pct" in rules:
        pct = profile.get("disability_pct")
        if pct is None or pct == "":
            missing_fields.append("disability_pct")
        else:
            pct_val = int(pct)
            if pct_val < rules["disability_min_pct"]:
                failed_reasons.append(f"Requires disability percentage >= {rules['disability_min_pct']}% (provided: {pct_val}%).")
            else:
                matched_reasons.append(f"Disability {pct_val}% meets >= {rules['disability_min_pct']}% threshold.")

    if rules.get("bpl_or_ration"):
        has_ration = profile.get("has_bpl_or_ration")
        if has_ration is None or has_ration == "":
            missing_fields.append("has_bpl_or_ration")
        elif not bool(has_ration) or str(has_ration).lower() == "false":
            failed_reasons.append("Requires BPL / Priority Ration Card.")
        else:
            matched_reasons.append("Has BPL / Ration Card.")

    if failed_reasons:
        status = "Not eligible"
        headline = f"Not eligible because: {failed_reasons[0]}"
    elif missing_fields:
        status = "Need more info"
        headline = f"Need more info ({', '.join(missing_fields)}) to confirm."
    else:
        status = "Possibly eligible"
        headline = "Possibly eligible (verify final rules on the official website)."

    return {
        "scheme_id": scheme["id"],
        "scheme_name": scheme["names"].get("en"),
        "names": scheme["names"],
        "category": scheme["category"],
        "status": status,
        "headline": headline,
        "matched_reasons": matched_reasons,
        "failed_reasons": failed_reasons,
        "missing_fields": missing_fields,
        "official_link": scheme["official_link"],
        "verify_note": scheme["verify_note"],
    }


def evaluate_all_schemes(profile: dict[str, Any]) -> list[dict]:
    results = [evaluate_scheme(s, profile) for s in load_schemes()]
    order = {"Possibly eligible": 0, "Need more info": 1, "Not eligible": 2}
    results.sort(key=lambda r: order.get(r["status"], 3))
    return results
