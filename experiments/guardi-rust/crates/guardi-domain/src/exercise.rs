//! Lossless structural representation of authored curriculum exercises.
//!
//! Exercise kinds and payload fields evolve independently across curricula.
//! Unknown kinds and unmodeled fields must therefore survive deserialization.

use std::collections::BTreeMap;

use serde::{Deserialize, Serialize};
use serde_json::Value;

/// One authored curriculum exercise, retaining every field not modeled here.
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct CurriculumExercise {
    /// The original curriculum exercise discriminator (for example `mc`,
    /// `translate_es_id`, `listen`, or a future kind).
    #[serde(rename = "type")]
    pub exercise_type: String,

    /// Optional vocabulary reference; some matching-style exercises are not
    /// attached to a single vocabulary item.
    #[serde(rename = "vocabId", default, skip_serializing_if = "Option::is_none")]
    pub vocab_id: Option<Value>,

    /// Authored prompt, when present.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub prompt: Option<String>,

    /// Every additional authored field, including answers, options, audio,
    /// hints, model answers, accepted answers, and future extensions.
    #[serde(flatten)]
    pub additional: BTreeMap<String, Value>,
}

impl CurriculumExercise {
    /// Reads an additional field without interpreting or rewriting it.
    pub fn field(&self, name: &str) -> Option<&Value> {
        self.additional.get(name)
    }
}

/// Result of evaluating an authored response with the deliberately strict
/// first-pass rules supported by this experimental domain crate.
#[derive(Clone, Copy, Debug, Eq, PartialEq)]
pub enum ExerciseEvaluation {
    Correct,
    Incorrect,
    Unsupported,
}

impl CurriculumExercise {
    /// Evaluates exact authored answers for multiple-choice, ordering, and
    /// short-answer exercises. It does not infer semantic equivalence,
    /// transliteration, spelling tolerance, or pronunciation quality.
    pub fn evaluate_response(&self, response: &Value) -> ExerciseEvaluation {
        let expected = match self.exercise_type.as_str() {
            "mc" => self.field("answer"),
            "order" => self.field("correctOrder"),
            "fill" | "translate_es_id" | "translate_es_target" => {
                if let Some(accepted) = self.field("acceptedAnswers").and_then(Value::as_array) {
                    return if accepted.iter().any(|answer| answer == response) {
                        ExerciseEvaluation::Correct
                    } else {
                        ExerciseEvaluation::Incorrect
                    };
                }
                self.field("answer")
            }
            _ => return ExerciseEvaluation::Unsupported,
        };

        match expected {
            Some(value) if value == response => ExerciseEvaluation::Correct,
            Some(_) => ExerciseEvaluation::Incorrect,
            None => ExerciseEvaluation::Unsupported,
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn evaluates_multiple_choice_and_ordering_responses() {
        let multiple_choice: CurriculumExercise = serde_json::from_str(
            r#"{"type":"mc","prompt":"Choose","options":["hola","adiós"],"answer":0}"#,
        )
        .expect("multiple choice fixture should deserialize");
        assert_eq!(
            multiple_choice.evaluate_response(&Value::from(0)),
            ExerciseEvaluation::Correct
        );
        assert_eq!(
            multiple_choice.evaluate_response(&Value::from(1)),
            ExerciseEvaluation::Incorrect
        );

        let ordering: CurriculumExercise = serde_json::from_str(
            r#"{"type":"order","words":["I","am","Luis"],"correctOrder":["I","am","Luis"]}"#,
        )
        .expect("ordering fixture should deserialize");
        assert_eq!(
            ordering.evaluate_response(&serde_json::json!(["I", "am", "Luis"])),
            ExerciseEvaluation::Correct
        );
        assert_eq!(
            ordering.evaluate_response(&serde_json::json!(["Luis", "I", "am"])),
            ExerciseEvaluation::Incorrect
        );
    }

    #[test]
    fn evaluates_authored_accepted_answers_without_semantic_guessing() {
        let exercise: CurriculumExercise = serde_json::from_str(
            r#"{"type":"fill","answer":"hello","acceptedAnswers":["hello","hi"]}"#,
        )
        .expect("text fixture should deserialize");
        assert_eq!(
            exercise.evaluate_response(&Value::from("hi")),
            ExerciseEvaluation::Correct
        );
        assert_eq!(
            exercise.evaluate_response(&Value::from("hey")),
            ExerciseEvaluation::Incorrect
        );
    }

    #[test]
    fn reports_unimplemented_exercise_kinds_as_unsupported() {
        let exercise: CurriculumExercise =
            serde_json::from_str(r#"{"type":"listen","audioText":"hello"}"#)
                .expect("listen fixture should deserialize");
        assert_eq!(
            exercise.evaluate_response(&Value::from("hello")),
            ExerciseEvaluation::Unsupported
        );
    }

    #[test]
    fn leaves_guided_writing_for_human_self_assessment() {
        let exercise: CurriculumExercise = serde_json::from_str(
            r#"{"type":"write","prompt":"Write a sentence","modelAnswer":"Hello!"}"#,
        )
        .expect("guided writing fixture should deserialize");
        assert_eq!(
            exercise.evaluate_response(&Value::from("Hello!")),
            ExerciseEvaluation::Unsupported
        );
    }

    #[test]
    fn preserves_multiple_existing_exercise_kinds_and_authored_payloads() {
        let samples = [
            r#"{"vocabId":"v1","type":"mc","prompt":"Choose","options":["a","b"],"answer":0}"#,
            r#"{"vocabId":"v2","type":"translate_es_id","prompt":"Translate","answer":"Meskipun","answerLanguage":"id"}"#,
            r#"{"vocabId":"v3","type":"listen","prompt":"Listen","audioText":"Guten Tag!","answer":"Guten Tag!"}"#,
            r#"{"vocabId":"v4","type":"write","prompt":"Write","hint":"Short answer","modelAnswer":"Hallo!","answerLanguage":"de"}"#,
            r#"{"type":"match","prompt":"Match pairs","pairs":[{"left":"hola","right":"hello"}]}"#,
        ];

        for sample in samples {
            let exercise: CurriculumExercise =
                serde_json::from_str(sample).expect("existing exercise shape should deserialize");
            let encoded = serde_json::to_value(&exercise).expect("exercise should serialize");
            let original: Value = serde_json::from_str(sample).expect("sample JSON is valid");
            assert_eq!(encoded, original);
        }
    }

    #[test]
    fn preserves_numeric_answers_and_structured_accepted_answers() {
        let source = r#"{
            "type":"fill",
            "prompt":"Complete",
            "answer":"Guten Tag",
            "acceptedAnswers":["Guten Tag","Guten Tag!"],
            "optionalWords":["bitte"],
            "metadata":{"reviewed":false}
        }"#;

        let exercise: CurriculumExercise =
            serde_json::from_str(source).expect("authored optional fields should deserialize");
        assert_eq!(
            exercise.field("answer"),
            Some(&Value::String("Guten Tag".into()))
        );
        assert_eq!(
            exercise
                .field("acceptedAnswers")
                .and_then(Value::as_array)
                .map(Vec::len),
            Some(2)
        );
        assert!(exercise.field("metadata").is_some());
    }

    #[test]
    fn retains_unknown_future_exercise_kinds_and_unicode_content() {
        let source = r#"{
            "type":"future_custom_kind",
            "prompt":"¿Qué significa こんにちは?",
            "tokens":["こんにちは","世界"],
            "answer":{"accepted":["世界"]}
        }"#;

        let exercise: CurriculumExercise =
            serde_json::from_str(source).expect("unknown exercise kinds remain readable");
        assert_eq!(exercise.exercise_type, "future_custom_kind");
        assert_eq!(
            exercise.prompt.as_deref(),
            Some("¿Qué significa こんにちは?")
        );
        let encoded = serde_json::to_value(exercise).expect("future kind should round-trip");
        let original: Value = serde_json::from_str(source).expect("sample JSON is valid");
        assert_eq!(encoded, original);
    }
}
