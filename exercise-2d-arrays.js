// Exercise: 2D arrays solutions

// Challenge 1: Student Scores
// allScores is a 2D array where each inner array contains three test scores
const allScores = [
  [88, 92, 79], // Student 1
  [95, 85, 91], // Student 2
  [76, 84, 89], // Student 3
];

// Challenge 2: Build a Seating Grid
// theaterSeating models three rows (A, B, C) with four seats each
const theaterSeating = [
  ["A1", "A2", "A3", "A4"],
  ["B1", "B2", "B3", "B4"],
  ["C1", "C2", "C3", "C4"],
];

// Challenge 3: Multi-Dimensional Contact List
// contactsList holds inner arrays with [Name, Email, Phone]
const contactsList = [
  ["Maya Patel", "maya.patel@example.com", "+1-555-0101"],
  ["Liam Chen", "liam.chen@example.com", "+1-555-0202"],
];

// Simple printout to verify the arrays
console.log('allScores:', allScores);
console.log('theaterSeating:', theaterSeating);
console.log('contactsList:', contactsList);

// Export for possible tests or imports
module.exports = { allScores, theaterSeating, contactsList };
