use std::hint::black_box;
use std::time::Instant;

use guardi_domain::LearnerBackupV3;

const FIXTURE: &str = include_str!("../../../fixtures/backup-v3.json");

fn main() {
    let iterations = 1_000usize;
    let warmup = 100usize;
    for _ in 0..warmup {
        let value: LearnerBackupV3 = serde_json::from_str(FIXTURE).expect("fixture parses");
        value.validate().expect("fixture validates");
        black_box(serde_json::to_string(&value).expect("fixture serializes"));
    }

    let mut samples = Vec::with_capacity(5);
    for _ in 0..5 {
        let start = Instant::now();
        for _ in 0..iterations {
            let value: LearnerBackupV3 = serde_json::from_str(black_box(FIXTURE))
                .expect("fixture parses");
            value.validate().expect("fixture validates");
            black_box(serde_json::to_string(&value).expect("fixture serializes"));
        }
        samples.push(start.elapsed().as_secs_f64() * 1_000.0 / iterations as f64);
    }
    samples.sort_by(f64::total_cmp);
    println!(
        "{{\"runtime\":\"Rust\",\"workload\":\"backup-v3-parse-validate-serialize\",\"iterations_per_sample\":{},\"median_ms_per_operation\":{:.6},\"fixture_bytes\":{}}}",
        iterations,
        samples[samples.len() / 2],
        FIXTURE.len()
    );
}
