from backend.services.eligibility import evaluate_scheme, load_schemes

SCHEMES = {s["id"]: s for s in load_schemes()}


def test_pm_kisan_eligible():
    res = evaluate_scheme(SCHEMES["pm-kisan"], {"age": 40, "occupation": "farmer", "has_land": True, "income": 120000})
    assert res["status"] == "Possibly eligible"


def test_pm_kisan_underage():
    res = evaluate_scheme(SCHEMES["pm-kisan"], {"age": 16, "occupation": "farmer", "has_land": True, "income": 120000})
    assert res["status"] == "Not eligible"


def test_pm_kisan_no_land():
    res = evaluate_scheme(SCHEMES["pm-kisan"], {"age": 40, "occupation": "farmer", "has_land": False, "income": 120000})
    assert res["status"] == "Not eligible"


def test_pm_kisan_high_income():
    res = evaluate_scheme(SCHEMES["pm-kisan"], {"age": 40, "occupation": "farmer", "has_land": True, "income": 400000})
    assert res["status"] == "Not eligible"


def test_pm_kisan_missing_info():
    res = evaluate_scheme(SCHEMES["pm-kisan"], {"age": 40, "occupation": "farmer"})
    assert res["status"] == "Need more info"
    assert "has_land" in res["missing_fields"]


def test_rythu_bharosa_telangana_eligible():
    res = evaluate_scheme(SCHEMES["rythu-bharosa-state"], {"age": 35, "occupation": "farmer", "state": "Telangana", "has_land": True})
    assert res["status"] == "Possibly eligible"


def test_rythu_bharosa_wrong_state():
    res = evaluate_scheme(SCHEMES["rythu-bharosa-state"], {"age": 35, "occupation": "farmer", "state": "Bihar", "has_land": True})
    assert res["status"] == "Not eligible"


def test_old_age_pension_eligible():
    res = evaluate_scheme(SCHEMES["igndps-old-age-pension"], {"age": 65, "income": 80000, "has_bpl_or_ration": True})
    assert res["status"] == "Possibly eligible"


def test_old_age_pension_too_young():
    res = evaluate_scheme(SCHEMES["igndps-old-age-pension"], {"age": 52, "income": 80000, "has_bpl_or_ration": True})
    assert res["status"] == "Not eligible"


def test_widow_pension_eligible():
    res = evaluate_scheme(SCHEMES["ignwps-widow-pension"], {"age": 50, "gender": "female", "income": 90000, "has_bpl_or_ration": True})
    assert res["status"] == "Possibly eligible"


def test_widow_pension_gender_mismatch():
    res = evaluate_scheme(SCHEMES["ignwps-widow-pension"], {"age": 50, "gender": "male", "income": 90000, "has_bpl_or_ration": True})
    assert res["status"] == "Not eligible"


def test_widow_pension_above_max_age():
    res = evaluate_scheme(SCHEMES["ignwps-widow-pension"], {"age": 84, "gender": "female", "income": 90000, "has_bpl_or_ration": True})
    assert res["status"] == "Not eligible"


def test_disability_pension_eligible():
    res = evaluate_scheme(SCHEMES["igndps-disability-pension"], {"age": 30, "income": 100000, "disability_pct": 60})
    assert res["status"] == "Possibly eligible"


def test_disability_pension_below_threshold():
    res = evaluate_scheme(SCHEMES["igndps-disability-pension"], {"age": 30, "income": 100000, "disability_pct": 20})
    assert res["status"] == "Not eligible"


def test_scholarship_student_eligible():
    res = evaluate_scheme(SCHEMES["nsp-post-matric-scholarship"], {"age": 19, "occupation": "student", "income": 150000})
    assert res["status"] == "Possibly eligible"


def test_mgnrega_labourer_eligible():
    res = evaluate_scheme(SCHEMES["mgnrega-employment"], {"age": 28, "occupation": "labourer"})
    assert res["status"] == "Possibly eligible"
