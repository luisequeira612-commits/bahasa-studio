//! Lossless structural representation of authored curriculum exercises.
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::collections::BTreeMap;
use unicode_normalization::UnicodeNormalization;

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct CurriculumExercise {
    #[serde(rename = "type")]
    pub exercise_type: String,
    #[serde(rename = "vocabId", default, skip_serializing_if = "Option::is_none")]
    pub vocab_id: Option<Value>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub prompt: Option<String>,
    #[serde(flatten)]
    pub additional: BTreeMap<String, Value>,
}

impl CurriculumExercise {
    pub fn field(&self, name: &str) -> Option<&Value> {
        self.additional.get(name)
    }
}

#[derive(Clone, Copy, Debug, Eq, PartialEq)]
pub enum ExerciseEvaluation {
    Correct,
    Typo,
    Incorrect,
    Unsupported,
}

impl CurriculumExercise {
    /// Mirrors Guardi's written-response normalization and one-character typo
    /// acceptance. It intentionally does not implement semantic equivalence.
    pub fn evaluate_response(&self, response: &Value) -> ExerciseEvaluation {
        match self.exercise_type.as_str() {
            "mc" => {
                return match self.field("answer") {
                    Some(value) if value == response => ExerciseEvaluation::Correct,
                    Some(_) => ExerciseEvaluation::Incorrect,
                    None => ExerciseEvaluation::Unsupported,
                };
            }
            "order" => {
                return match self.field("correctOrder") {
                    Some(value) if value == response => ExerciseEvaluation::Correct,
                    Some(_) => ExerciseEvaluation::Incorrect,
                    None => ExerciseEvaluation::Unsupported,
                };
            }
            "fill" | "translate_es_id" | "translate_es_target" | "translate_target_es" => {}
            _ => return ExerciseEvaluation::Unsupported,
        }

        let input = match response.as_str() {
            Some(value) => normalize(value),
            None => return ExerciseEvaluation::Incorrect,
        };
        let mut answers = Vec::new();
        if let Some(answer) = self.field("answer").and_then(Value::as_str) {
            answers.push(answer.to_owned());
        }
        if let Some(values) = self.field("acceptedAnswers").and_then(Value::as_array) {
            for item in values {
                if let Some(value) = item.as_str() {
                    answers.push(value.to_owned());
                } else if item.get("text").and_then(Value::as_str).is_some()
                    && accepted_status(item.get("status"))
                {
                    answers.push(item["text"].as_str().unwrap_or_default().to_owned());
                }
            }
        }
        let optional: Vec<String> = self
            .field("optionalWords")
            .and_then(Value::as_array)
            .map(|items| {
                items
                    .iter()
                    .filter_map(Value::as_str)
                    .map(normalize)
                    .filter(|value| !value.is_empty())
                    .collect()
            })
            .unwrap_or_default();
        let mut candidates = Vec::new();
        for answer in answers {
            let normalized = normalize(&answer);
            if normalized.is_empty() {
                continue;
            }
            let mut variants = vec![normalized];
            for word in &optional {
                let mut expanded = variants.clone();
                for value in &variants {
                    let without = value
                        .split_whitespace()
                        .filter(|token| *token != word)
                        .collect::<Vec<_>>()
                        .join(" ");
                    if without != *value && !expanded.contains(&without) {
                        expanded.push(without);
                    }
                }
                variants = expanded;
            }
            candidates.extend(variants);
        }
        if candidates.iter().any(|candidate| candidate == &input) {
            return ExerciseEvaluation::Correct;
        }
        if candidates
            .iter()
            .any(|candidate| one_word_typo(&input, candidate))
        {
            return ExerciseEvaluation::Typo;
        }
        ExerciseEvaluation::Incorrect
    }
}

fn accepted_status(status: Option<&Value>) -> bool {
    match status {
        None | Some(Value::Null) | Some(Value::Bool(false)) => true,
        Some(Value::Number(number)) if number.as_f64() == Some(0.0) => true,
        Some(Value::String(value)) => value.is_empty() || value == "approved",
        _ => false,
    }
}

fn normalize(value: &str) -> String {
    let compatibility: String = value.nfkc().collect();
    let lowered: String = compatibility.chars().flat_map(char::to_lowercase).collect();
    let without_diacritics: String = lowered.nfd().filter(|ch| !is_combining_mark(*ch)).collect();
    let normalized: String = without_diacritics.nfc().collect();
    let mut out = String::new();
    for ch in normalized.chars() {
        if matches!(ch, '‘' | '’' | '‛' | 'ʼ' | '＇' | '\x60' | '\'') {
            continue;
        }
        if matches!(
            ch,
            '“' | '”'
                | '„'
                | '‟'
                | '«'
                | '»'
                | '"'
                | '.'
                | ','
                | '!'
                | '?'
                | '¿'
                | '¡'
                | ';'
                | ':'
                | '…'
                | '('
                | ')'
                | '['
                | ']'
                | '{'
                | '}'
        ) {
            out.push(' ');
        } else {
            out.push(ch);
        }
    }
    out.split_whitespace().collect::<Vec<_>>().join(" ")
}

fn is_combining_mark(ch: char) -> bool {
    matches!(ch as u32, 0x0300..=0x036f)
}

fn one_word_typo(input: &str, expected: &str) -> bool {
    let a: Vec<&str> = input.split_whitespace().collect();
    let b: Vec<&str> = expected.split_whitespace().collect();
    if a.len() != b.len() {
        return false;
    }
    let mut differences = 0;
    for (left, right) in a.iter().zip(b.iter()) {
        if left == right {
            continue;
        }
        if left
            .encode_utf16()
            .count()
            .min(right.encode_utf16().count())
            < 5
            || !one_edit_apart(left, right)
        {
            return false;
        }
        differences += 1;
        if differences > 1 {
            return false;
        }
    }
    differences == 1
}

fn one_edit_apart(a: &str, b: &str) -> bool {
    let a: Vec<u16> = a.encode_utf16().collect();
    let b: Vec<u16> = b.encode_utf16().collect();
    if a == b || a.len().abs_diff(b.len()) > 1 {
        return false;
    }
    let (mut i, mut j, mut edits) = (0, 0, 0);
    while i < a.len() && j < b.len() {
        if a[i] == b[j] {
            i += 1;
            j += 1;
            continue;
        }
        edits += 1;
        if edits > 1 {
            return false;
        }
        if a.len() > b.len() {
            i += 1;
        } else if b.len() > a.len() {
            j += 1;
        } else {
            i += 1;
            j += 1;
        }
    }
    if i < a.len() || j < b.len() {
        edits += 1;
    }
    edits == 1
}

#[cfg(test)]
mod tests {
    use super::*;

    fn exercise(source: &str) -> CurriculumExercise {
        serde_json::from_str(source).unwrap()
    }

    #[test]
    fn evaluates_multiple_choice_and_ordering() {
        assert_eq!(
            exercise(r#"{"type":"mc","answer":0}"#).evaluate_response(&Value::from(0)),
            ExerciseEvaluation::Correct
        );
        assert_eq!(
            exercise(r#"{"type":"order","correctOrder":["I","am"]}"#)
                .evaluate_response(&serde_json::json!(["I", "am"])),
            ExerciseEvaluation::Correct
        );
    }

    #[test]
    fn written_answers_match_production_normalization() {
        let ex = exercise(
            r#"{"type":"fill","answer":"Guten Tag!","acceptedAnswers":["Hallo"],"answerLanguage":"de"}"#,
        );
        assert_eq!(
            ex.evaluate_response(&Value::from("  GUTEN   TAG ")),
            ExerciseEvaluation::Correct
        );
        assert_eq!(
            ex.evaluate_response(&Value::from("HÁLLO!")),
            ExerciseEvaluation::Correct
        );
    }

    #[test]
    fn optional_words_and_approved_alternatives_are_supported() {
        let ex = exercise(
            r#"{"type":"fill","answer":"I like the apple","optionalWords":["the"],"acceptedAnswers":[{"text":"I enjoy apples","status":"approved"},{"text":"wrong","status":"rejected"}]}"#,
        );
        assert_eq!(
            ex.evaluate_response(&Value::from("I like apple")),
            ExerciseEvaluation::Correct
        );
        assert_eq!(
            ex.evaluate_response(&Value::from("I enjoy apples")),
            ExerciseEvaluation::Correct
        );
        assert_eq!(
            ex.evaluate_response(&Value::from("wrong")),
            ExerciseEvaluation::Incorrect
        );
    }

    #[test]
    fn accepts_only_a_single_small_typo_per_answer() {
        let ex = exercise(r#"{"type":"translate_es_target","answer":"Guten Morgen"}"#);
        assert_eq!(
            ex.evaluate_response(&Value::from("Guten Morgn")),
            ExerciseEvaluation::Typo
        );
        assert_eq!(
            ex.evaluate_response(&Value::from("Guten Mrogen")),
            ExerciseEvaluation::Incorrect
        );
        assert_eq!(
            ex.evaluate_response(&Value::from("Guten Mrogenn")),
            ExerciseEvaluation::Incorrect
        );
    }

    #[test]
    fn guided_writing_and_unimplemented_kinds_remain_unsupported() {
        assert_eq!(
            exercise(r#"{"type":"write","modelAnswer":"Hello"}"#)
                .evaluate_response(&Value::from("Hello")),
            ExerciseEvaluation::Unsupported
        );
        assert_eq!(
            exercise(r#"{"type":"listen","answer":"Hello"}"#)
                .evaluate_response(&Value::from("Hello")),
            ExerciseEvaluation::Unsupported
        );
    }

    #[test]
    fn preserves_authored_exercise_payloads_and_unicode() {
        let source = r#"{"type":"future_kind","prompt":"¿Qué significa こんにちは?","tokens":["こんにちは"],"answer":{"accepted":["世界"]}}"#;
        let ex = exercise(source);
        assert_eq!(
            serde_json::to_value(ex).unwrap(),
            serde_json::from_str::<Value>(source).unwrap()
        );
    }

    #[test]
    fn shared_parity_fixtures_match_expected_statuses() {
        let fixtures: Vec<Value> =
            serde_json::from_str(include_str!("../../../fixtures/exercise-parity.json"))
                .expect("shared exercise fixtures parse");

        for fixture in fixtures {
            let id = fixture["id"].as_str().expect("fixture id");
            let exercise: CurriculumExercise =
                serde_json::from_value(fixture["exercise"].clone()).expect("exercise parses");
            let actual = match exercise.evaluate_response(&fixture["response"]) {
                ExerciseEvaluation::Correct => "correct",
                ExerciseEvaluation::Typo => "typo",
                ExerciseEvaluation::Incorrect => "incorrect",
                ExerciseEvaluation::Unsupported => "unsupported",
            };
            assert_eq!(
                actual,
                fixture["expected"].as_str().unwrap(),
                "fixture {id}"
            );
        }
    }
}
