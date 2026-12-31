//! Small, validated domain primitives for the experimental Guardi Rust track.

use std::{fmt, str::FromStr};

use unic_langid::LanguageIdentifier;

mod curriculum;
mod exercise;
mod progress;
pub use curriculum::{
    CourseManifest, CurriculumBlock, CurriculumLesson, CurriculumTrap, CurriculumUnit,
    CurriculumVocabulary,
};
pub use exercise::{CurriculumExercise, ExerciseEvaluation};
pub use progress::{BackupSrsEntry, BackupValidationError, LearnerBackupV3};

/// A canonicalized BCP-47 language identifier.
///
/// A valid identifier does not imply that Guardi currently publishes a course
/// for that language.
#[derive(Clone, Debug, Eq, Hash, PartialEq)]
pub struct LanguageTag(LanguageIdentifier);

impl LanguageTag {
    /// Returns the canonical language identifier as a string.
    pub fn as_str(&self) -> String {
        self.0.to_string()
    }
}

impl FromStr for LanguageTag {
    type Err = unic_langid::LanguageIdentifierError;

    fn from_str(value: &str) -> Result<Self, Self::Err> {
        LanguageIdentifier::from_str(value).map(Self)
    }
}

impl fmt::Display for LanguageTag {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        self.0.fmt(formatter)
    }
}

/// CEFR level associated with a course.
#[derive(Clone, Copy, Debug, Eq, Hash, PartialEq)]
pub enum CourseLevel {
    A1,
    A2,
    B1,
    B2,
    C1,
    C2,
}

impl CourseLevel {
    pub const ALL: [Self; 6] = [Self::A1, Self::A2, Self::B1, Self::B2, Self::C1, Self::C2];

    pub const fn as_str(self) -> &'static str {
        match self {
            Self::A1 => "A1",
            Self::A2 => "A2",
            Self::B1 => "B1",
            Self::B2 => "B2",
            Self::C1 => "C1",
            Self::C2 => "C2",
        }
    }
}

impl fmt::Display for CourseLevel {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        formatter.write_str(self.as_str())
    }
}

/// Stable identity for a language course at a CEFR level.
///
/// Course availability and curriculum loading are separate concerns and will
/// be modeled only after the existing production contracts are mapped.
#[derive(Clone, Debug, Eq, Hash, PartialEq)]
pub struct CourseKey {
    language: LanguageTag,
    level: CourseLevel,
}

impl CourseKey {
    pub fn new(language: LanguageTag, level: CourseLevel) -> Self {
        Self { language, level }
    }

    pub fn language(&self) -> &LanguageTag {
        &self.language
    }

    pub const fn level(&self) -> CourseLevel {
        self.level
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn accepts_language_tags_used_by_multiple_writing_systems() {
        for tag in [
            "es", "en-US", "pt-BR", "zh-Hans", "ja-JP", "ko-KR", "sr-Latn",
        ] {
            assert!(
                LanguageTag::from_str(tag).is_ok(),
                "expected {tag} to be valid"
            );
        }
    }

    #[test]
    fn rejects_malformed_language_tags() {
        for tag in ["", "not_a_locale", "en--US", "123"] {
            assert!(
                LanguageTag::from_str(tag).is_err(),
                "expected {tag:?} to be rejected"
            );
        }
    }

    #[test]
    fn course_key_keeps_language_and_level_together() {
        let language = LanguageTag::from_str("pt-BR").expect("valid locale");
        let key = CourseKey::new(language, CourseLevel::B2);

        assert_eq!(key.language().to_string(), "pt-BR");
        assert_eq!(key.level(), CourseLevel::B2);
        assert_eq!(key.level().to_string(), "B2");
    }

    #[test]
    fn exposes_all_six_cefr_levels() {
        assert_eq!(
            CourseLevel::ALL.map(CourseLevel::as_str),
            ["A1", "A2", "B1", "B2", "C1", "C2"]
        );
    }
}
