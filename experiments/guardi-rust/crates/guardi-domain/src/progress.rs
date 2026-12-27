//! Typed representation of Guardi's current JSON backup format (version 3).
//!
//! This is an experimental codec/domain boundary only. It does not read or
//! mutate IndexedDB and does not change the production backup implementation.

use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::{collections::HashSet, str::FromStr};

use crate::LanguageTag;

/// Current, strict backup payload exported by Guardi.
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct LearnerBackupV3 {
    pub version: u8,
    pub language: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub exported_at: Option<String>,
    #[serde(default)]
    pub custom_units: Vec<Value>,
    #[serde(default)]
    pub syllabus_pos: u32,
    pub xp: u64,
    #[serde(default)]
    pub completed_units: Vec<String>,
    #[serde(default)]
    pub completed_lessons: Vec<String>,
    #[serde(default)]
    pub study_activity: Option<Value>,
    #[serde(default)]
    pub srs: Vec<BackupSrsEntry>,
}

/// A spaced-repetition record in the existing backup contract.
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct BackupSrsEntry {
    pub key: String,
    pub val: Value,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub enum BackupValidationError {
    UnsupportedVersion,
    InvalidLanguage,
    RetiredLanguage,
    InvalidXp,
    InvalidSyllabusPosition,
    TooManyCompletedUnits,
    TooManyCompletedLessons,
    InvalidOrDuplicateProgressId,
    UnsupportedCustomUnits,
    TooManySrsEntries,
    InvalidSrsEntry,
}

impl LearnerBackupV3 {
    /// Checks structural invariants shared with the current production v3
    /// backup validator. Course availability and SRS vocabulary membership
    /// remain application-level checks.
    pub fn validate(&self) -> Result<(), BackupValidationError> {
        if self.version != 3 {
            return Err(BackupValidationError::UnsupportedVersion);
        }
        LanguageTag::from_str(&self.language)
            .map_err(|_| BackupValidationError::InvalidLanguage)?;
        if self.language.eq_ignore_ascii_case("id") {
            return Err(BackupValidationError::RetiredLanguage);
        }
        if self.xp > 1_000_000_000 {
            return Err(BackupValidationError::InvalidXp);
        }
        if self.syllabus_pos > 1_000 {
            return Err(BackupValidationError::InvalidSyllabusPosition);
        }
        if self.completed_units.len() > 200 {
            return Err(BackupValidationError::TooManyCompletedUnits);
        }
        if self.completed_lessons.len() > 1_000 {
            return Err(BackupValidationError::TooManyCompletedLessons);
        }
        if !unique_bounded_ids(&self.completed_units, 100)
            || !unique_bounded_ids(&self.completed_lessons, 120)
        {
            return Err(BackupValidationError::InvalidOrDuplicateProgressId);
        }
        if !self.custom_units.is_empty() {
            return Err(BackupValidationError::UnsupportedCustomUnits);
        }
        if self.srs.len() > 10_000
            || self
                .srs
                .iter()
                .any(|entry| entry.key.is_empty() || !entry.val.is_object())
        {
            return Err(if self.srs.len() > 10_000 {
                BackupValidationError::TooManySrsEntries
            } else {
                BackupValidationError::InvalidSrsEntry
            });
        }
        let mut seen = HashSet::with_capacity(self.srs.len());
        if self.srs.iter().any(|entry| !seen.insert(&entry.key)) {
            return Err(BackupValidationError::InvalidSrsEntry);
        }
        Ok(())
    }
}

fn unique_bounded_ids(values: &[String], max_len: usize) -> bool {
    let mut seen = HashSet::with_capacity(values.len());
    values
        .iter()
        .all(|value| !value.is_empty() && value.len() <= max_len && seen.insert(value))
}


#[cfg(test)]
mod tests {
    use super::*;

    const BACKUP: &str = r#"{
        "version":3,
        "language":"ja-JP",
        "exportedAt":"2026-12-27T10:00:00.000Z",
        "customUnits":[],
        "syllabusPos":4,
        "xp":1250,
        "completedUnits":["ja_a1_u1"],
        "completedLessons":["ja_a1_u1|0","ja_a1_u1|1"],
        "studyActivity":{"currentStreak":2,"dailyGoal":30,"futureMetric":"保持"},
        "srs":[{"key":"ja_a1_v1","val":{"attempts":3,"correct":2,"incorrect":1,"futureField":{"ok":true}}}]
    }"#;

    #[test]
    fn reads_and_round_trips_current_v3_backup_without_losing_unicode_or_extensions() {
        let backup: LearnerBackupV3 =
            serde_json::from_str(BACKUP).expect("v3 backup should deserialize");
        backup
            .validate()
            .expect("v3 backup should be structurally valid");
        let encoded = serde_json::to_value(backup).expect("backup should serialize");
        let original: Value = serde_json::from_str(BACKUP).expect("fixture is valid JSON");
        assert_eq!(encoded, original);
        assert_eq!(
            encoded["studyActivity"]["futureMetric"].as_str(),
            Some("保持")
        );
    }

    #[test]
    fn rejects_duplicate_progress_identifiers() {
        let mut backup: LearnerBackupV3 =
            serde_json::from_str(BACKUP).expect("fixture should deserialize");
        backup.completed_units.push("ja_a1_u1".into());
        assert_eq!(
            backup.validate(),
            Err(BackupValidationError::InvalidOrDuplicateProgressId)
        );
    }

    #[test]
    fn rejects_unsupported_backup_versions_and_retired_language() {
        let mut backup: LearnerBackupV3 =
            serde_json::from_str(BACKUP).expect("fixture should deserialize");
        backup.version = 4;
        assert_eq!(
            backup.validate(),
            Err(BackupValidationError::UnsupportedVersion)
        );
        backup.version = 3;
        backup.language = "id".into();
        assert_eq!(
            backup.validate(),
            Err(BackupValidationError::RetiredLanguage)
        );
    }

    #[test]
    fn rejects_custom_units_that_production_no_longer_restores() {
        let mut backup: LearnerBackupV3 =
            serde_json::from_str(BACKUP).expect("fixture should deserialize");
        backup.custom_units.push(serde_json::json!({"id":"legacy"}));
        assert_eq!(
            backup.validate(),
            Err(BackupValidationError::UnsupportedCustomUnits)
        );
    }

    #[test]
    fn rejects_unknown_top_level_backup_fields() {
        let source = BACKUP.replace("\"xp\":1250", "\"xp\":1250,\"unrecognized\":true");
        assert!(serde_json::from_str::<LearnerBackupV3>(&source).is_err());
    }
}
