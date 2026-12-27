//! Thin WebAssembly boundary for exercising the Rust domain from a browser.
//! JSON crosses the boundary as text to keep the initial interface explicit.

use guardi_domain::{CurriculumExercise, ExerciseEvaluation};
use serde_json::{json, Value};
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn evaluate_exercise(exercise_json: &str, response_json: &str) -> String {
    let result = (|| -> Result<Value, String> {
        let exercise: CurriculumExercise =
            serde_json::from_str(exercise_json).map_err(|error| error.to_string())?;
        let response: Value =
            serde_json::from_str(response_json).map_err(|error| error.to_string())?;

        let evaluation = match exercise.evaluate_response(&response) {
            ExerciseEvaluation::Correct => "correct",
            ExerciseEvaluation::Typo => "typo",
            ExerciseEvaluation::Incorrect => "incorrect",
            ExerciseEvaluation::Unsupported => "unsupported",
        };

        Ok(json!({ "status": evaluation }))
    })();

    match result {
        Ok(value) => value.to_string(),
        Err(error) => json!({ "error": error }).to_string(),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn evaluates_a_multiple_choice_exercise_through_the_browser_boundary() {
        let exercise = r#"{"type":"mc","prompt":"Choose","answer":1}"#;
        assert_eq!(evaluate_exercise(exercise, "1"), r#"{"status":"correct"}"#);
    }

    #[test]
    fn reports_malformed_json_without_panicking() {
        assert!(evaluate_exercise("{", "1").contains("\"error\""));
    }

    #[test]
    fn reports_unsupported_exercise_types_explicitly() {
        let exercise = r#"{"type":"listen","prompt":"Listen"}"#;
        assert_eq!(
            evaluate_exercise(exercise, "null"),
            r#"{"status":"unsupported"}"#
        );
    }
}
