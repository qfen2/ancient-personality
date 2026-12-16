/* Pure scoring and matching functions for 千年人格图鉴. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.AncientQuizScoring = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const DIMENSIONS = ['M', 'A', 'E', 'C', 'I'];

  function assertQuestionsAndAnswers(questions, answers) {
    if (!Array.isArray(questions) || questions.length === 0) {
      throw new TypeError('questions must be a non-empty array');
    }
    if (!Array.isArray(answers) || answers.length !== questions.length) {
      throw new TypeError('answers must contain one option index per question');
    }
    questions.forEach((question, index) => {
      if (!question || !Array.isArray(question.options) || question.options.length < 2) {
        throw new TypeError(`question ${index} has no valid options`);
      }
      const selected = answers[index];
      if (!Number.isInteger(selected) || selected < 0 || selected >= question.options.length) {
        throw new RangeError(`answer ${index} is not a valid option index`);
      }
    });
  }

  function calculateScores(questions, answers) {
    assertQuestionsAndAnswers(questions, answers);
    const raw = Object.fromEntries(DIMENSIONS.map(d => [d, 0]));
    const expected = Object.fromEntries(DIMENSIONS.map(d => [d, 0]));
    const variance = Object.fromEntries(DIMENSIONS.map(d => [d, 0]));

    questions.forEach((question, index) => {
      const selected = question.options[answers[index]][1] || {};
      DIMENSIONS.forEach(dimension => {
        raw[dimension] += Number(selected[dimension] || 0);
        const values = question.options.map(option => Number((option[1] || {})[dimension] || 0));
        const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
        expected[dimension] += mean;
        variance[dimension] += values.reduce((sum, value) => sum + Math.pow(value - mean, 2), 0) / values.length;
      });
    });

    const scores = {};
    DIMENSIONS.forEach(dimension => {
      const standardDeviation = Math.sqrt(variance[dimension]);
      const zScore = standardDeviation > 0 ? (raw[dimension] - expected[dimension]) / standardDeviation : 0;
      // A centered index makes 50 the expected baseline under neutral/random option selection.
      // 18 points per standard deviation provides useful spread while retaining a 0–100 scale.
      scores[dimension] = Math.max(0, Math.min(100, Math.round(50 + zScore * 18)));
    });

    return { scores, raw, expected, variance };
  }

  function rankProfiles(scores, profiles, genderPreference = 'all') {
    if (!scores || !DIMENSIONS.every(d => Number.isFinite(scores[d]) && scores[d] >= 0 && scores[d] <= 100)) {
      throw new TypeError('scores must contain five numeric values in the range 0–100');
    }
    if (!Array.isArray(profiles) || profiles.length === 0) {
      throw new TypeError('profiles must be a non-empty array');
    }
    const allowedPreferences = ['all', 'male', 'female'];
    if (!allowedPreferences.includes(genderPreference)) throw new TypeError('genderPreference must be all, male, or female');
    const candidates = genderPreference === 'all' ? profiles : profiles.filter(profile => profile.gender === genderPreference);
    if (candidates.length === 0) throw new RangeError(`no profiles available for preference: ${genderPreference}`);
    return candidates.map(profile => {
      if (!profile || !profile.vector || !DIMENSIONS.every(d => Number.isFinite(profile.vector[d]))) {
        throw new TypeError('every profile must have a complete five-dimension vector');
      }
      const distance = Math.sqrt(DIMENSIONS.reduce((sum, d) => sum + Math.pow(scores[d] - profile.vector[d], 2), 0) / DIMENSIONS.length);
      return { profile, distance, similarity: Math.max(0, Math.round(100 - distance)) };
    }).sort((a, b) => a.distance - b.distance || String(a.profile.name).localeCompare(String(b.profile.name), 'zh-CN'));
  }

  function calculateResult(questions, answers, profiles, genderPreference = 'all') {
    const vector = calculateScores(questions, answers);
    return { ...vector, ranked: rankProfiles(vector.scores, profiles, genderPreference) };
  }

  return { DIMENSIONS, calculateScores, rankProfiles, calculateResult };
});
