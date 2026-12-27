//! Lossless data models for Guardi's manifest-based curriculum format.

use std::collections::BTreeMap;

use serde::{Deserialize, Serialize};
use serde_json::Value;

use crate::CurriculumExercise;

/// Course manifest used to locate published curriculum blocks.
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CourseManifest {
    pub id: String,
    pub language: String,
    pub title: String,
    pub total_units: u32,
    pub published_units: Vec<u32>,
    pub blocks: Vec<CurriculumBlock>,
    #[serde(flatten)]
    pub additional: BTreeMap<String, Value>,
}

/// A separately loaded file containing a subset of a course's units.
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct CurriculumBlock {
    pub id: String,
    pub path: String,
    pub units: Vec<u32>,
    #[serde(flatten)]
    pub additional: BTreeMap<String, Value>,
}

/// A unit as authored in a curriculum block.
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct CurriculumUnit {
    #[serde(
        rename = "unitNumber",
        default,
        skip_serializing_if = "Option::is_none"
    )]
    pub unit_number: Option<u32>,
    pub id: String,
    pub title: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub desc: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub grammar: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub trap: Option<CurriculumTrap>,
    #[serde(default)]
    pub vocab: Vec<CurriculumVocabulary>,
    #[serde(default)]
    pub lessons: Vec<CurriculumLesson>,
    #[serde(default)]
    pub exercises: Vec<CurriculumExercise>,
    #[serde(flatten)]
    pub additional: BTreeMap<String, Value>,
}

/// Optional authored warning about a common learning error.
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct CurriculumTrap {
    pub title: String,
    pub detail: String,
    #[serde(flatten)]
    pub additional: BTreeMap<String, Value>,
}

/// Vocabulary data supports both legacy fields and optional multilingual extensions.
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct CurriculumVocabulary {
    pub id: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub target: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub idn: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub esp: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub ex: Option<String>,
    #[serde(rename = "exEsp", default, skip_serializing_if = "Option::is_none")]
    pub legacy_ex_esp: Option<String>,
    #[serde(flatten)]
    pub additional: BTreeMap<String, Value>,
}

/// Lesson-level authored objectives, vocabulary references, and exercises.
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct CurriculumLesson {
    pub title: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub objective: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub grammar: Option<String>,
    #[serde(rename = "vocabIds", default)]
    pub vocab_ids: Vec<Value>,
    #[serde(rename = "reviewVocabIds", default)]
    pub review_vocab_ids: Vec<Value>,
    #[serde(default)]
    pub exercises: Vec<CurriculumExercise>,
    #[serde(flatten)]
    pub additional: BTreeMap<String, Value>,
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn reads_manifest_blocks_and_published_unit_numbers() {
        let source = r#"{
            "id":"A1","language":"en","title":"A1 — Principiante",
            "totalUnits":32,"publishedUnits":[1,2],
            "blocks":[{"id":"01-02","path":"./languages/en/curriculum/a1/units-01-02.js","units":[1,2]}]
        }"#;
        let manifest: CourseManifest =
            serde_json::from_str(source).expect("manifest should deserialize");
        assert_eq!(manifest.total_units, 32);
        assert_eq!(manifest.published_units, vec![1, 2]);
        assert_eq!(manifest.blocks[0].units, vec![1, 2]);
    }

    #[test]
    fn preserves_legacy_and_extended_vocabulary_fields() {
        let source = r#"{
            "id":"ja_a1_v1","target":"こんにちは","esp":"hola",
            "ex":"こんにちは。","exEsp":"Hola.",
            "reading":"コンニチハ","transliteration":"konnichiwa",
            "tokens":["こんにちは"],"verification":{"status":"not_checked","sources":[]}
        }"#;
        let vocab: CurriculumVocabulary =
            serde_json::from_str(source).expect("vocabulary should deserialize");
        assert_eq!(vocab.target.as_deref(), Some("こんにちは"));
        assert_eq!(
            vocab
                .additional
                .get("transliteration")
                .and_then(Value::as_str),
            Some("konnichiwa")
        );
        let encoded = serde_json::to_value(vocab).expect("vocabulary should serialize");
        let original: Value = serde_json::from_str(source).expect("sample JSON is valid");
        assert_eq!(encoded, original);
    }

    #[test]
    fn preserves_unit_lesson_and_unknown_curriculum_extensions() {
        let source = r#"{
            "unitNumber":1,"id":"ja_a1_u1","title":"あいさつ",
            "desc":"基本のあいさつ","grammar":"日本語の表現",
            "trap":{"title":"注意","detail":"文字体系を混同しない"},
            "vocab":[{"id":"v1","target":"こんにちは","esp":"hola","reading":"コンニチハ"}],
            "lessons":[{
                "title":"Lección 1","objective":"Saludar",
                "vocabIds":["v1"],"reviewVocabIds":[],
                "exercises":[{"type":"mc","prompt":"¿Qué significa?","options":["hola","adiós"],"answer":0}],
                "futureLessonField":{"enabled":true}
            }],
            "exercises":[{"type":"future_kind","prompt":"世界","payload":{"ok":true}}],
            "futureUnitField":"preserve me"
        }"#;
        let unit: CurriculumUnit = serde_json::from_str(source).expect("unit should deserialize");
        assert_eq!(unit.unit_number, Some(1));
        assert_eq!(unit.vocab[0].target.as_deref(), Some("こんにちは"));
        assert_eq!(unit.lessons[0].vocab_ids, vec![Value::String("v1".into())]);
        assert_eq!(unit.exercises[0].exercise_type, "future_kind");
        let encoded = serde_json::to_value(unit).expect("unit should serialize");
        let original: Value = serde_json::from_str(source).expect("sample JSON is valid");
        assert_eq!(encoded, original);
    }
}
