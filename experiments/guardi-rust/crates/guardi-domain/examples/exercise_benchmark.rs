use std::hint::black_box;
use std::time::Instant;

use guardi_domain::{CurriculumExercise, ExerciseEvaluation};
use serde_json::Value;

const FIXTURES: &str = include_str!("../../../fixtures/exercise-parity.json");
const ITERATIONS: usize = 2_000;
const SAMPLES: usize = 5;

fn status(exercise: &CurriculumExercise, response: &Value) -> &'static str {
    match exercise.evaluate_response(response) {
        ExerciseEvaluation::Correct => "correct",
        ExerciseEvaluation::Typo => "typo",
        ExerciseEvaluation::Incorrect => "incorrect",
        ExerciseEvaluation::Unsupported => "unsupported",
    }
}

fn main() {
    let fixtures: Vec<Value> = serde_json::from_str(FIXTURES).expect("fixtures parse");
    let cases: Vec<(CurriculumExercise, Value, String)> = fixtures
        .iter()
        .map(|fixture| {
            (
                serde_json::from_value(fixture["exercise"].clone()).expect("exercise parses"),
                fixture["response"].clone(),
                fixture["expected"]
                    .as_str()
                    .expect("expected status")
                    .to_owned(),
            )
        })
        .collect();

    for (exercise, response, expected) in &cases {
        assert_eq!(status(exercise, response), expected);
    }
    for _ in 0..200 {
        for (exercise, response, _) in &cases {
            black_box(status(black_box(exercise), black_box(response)));
        }
    }

    let mut samples = Vec::with_capacity(SAMPLES);
    for _ in 0..SAMPLES {
        let start = Instant::now();
        for _ in 0..ITERATIONS {
            for (exercise, response, _) in &cases {
                black_box(status(black_box(exercise), black_box(response)));
            }
        }
        samples
            .push(start.elapsed().as_secs_f64() * 1_000_000.0 / (ITERATIONS * cases.len()) as f64);
    }
    samples.sort_by(f64::total_cmp);
    println!(
        "{{\"runtime\":\"Rust native\",\"workload\":\"exercise-evaluation-preparsed\",\"fixture_count\":{},\"iterations_per_fixture_per_sample\":{},\"median_us_per_evaluation\":{:.6}}}",
        cases.len(), ITERATIONS, samples[SAMPLES / 2]
    );
}
