from backend.services.language_detect import detect_language


def test_detect_english():
    res = detect_language("How do I apply for PM Kisan?")
    assert res["detected_code"] == "en"


def test_detect_hindi_devanagari():
    res = detect_language("मुझे किसान योजना के बारे में बताओ")
    assert res["detected_code"] == "hi"


def test_detect_marathi_devanagari():
    res = detect_language("मला शेतकरी योजना आणि कागदपत्रे हवी आहेत")
    assert res["detected_code"] == "mr"


def test_detect_telugu():
    res = detect_language("నాకు రైతు భరోసా పథకం కావాలి")
    assert res["detected_code"] == "te"


def test_detect_tamil():
    res = detect_language("எனக்கு முதியோர் ஓய்வூதியத் திட்டம் வேண்டும்")
    assert res["detected_code"] == "ta"


def test_detect_kannada():
    res = detect_language("ನನಗೆ ರೈತ ಭರೋಸಾ ಯೋಜನೆ ಬೇಕು")
    assert res["detected_code"] == "kn"


def test_detect_malayalam():
    res = detect_language("എനിക്ക് തൊഴിലുറപ്പ് പദ്ധതി വിവരങ്ങൾ വേണം")
    assert res["detected_code"] == "ml"


def test_detect_bengali():
    res = detect_language("আমি কিষাণ সম্মান নিধি প্রকল্প চাই")
    assert res["detected_code"] == "bn"


def test_detect_mixed_hinglish():
    res = detect_language("mujhe kisan yojana kaise milega")
    assert res["detected_code"] == "hi"
    assert res["is_mixed"] is True


def test_detect_mixed_tenglish():
    res = detect_language("naku rythu bharosa details cheppandi")
    assert res["detected_code"] == "te"
    assert res["is_mixed"] is True


def test_detect_mixed_telugu_english():
    res = detect_language("నాకు PM-KISAN scheme documents కావాలి")
    assert res["detected_code"] == "te"
    assert res["is_mixed"] is True


def test_detect_empty_fallback():
    res = detect_language("", recognition_hint="te-IN")
    assert res["detected_code"] == "te"
    assert res["confidence"] == 0.0
