/**
 * CUHK Coursework Catalog.
 * Add new courses here — filters, stats, and cards update automatically.
 */

export const FACULTY_META = {
  'Risk Management': {
    shortLabel: 'RMSC',
    tone: 'teal',
  },
  'Computer Science': {
    shortLabel: 'CSCI',
    tone: 'amber',
  },
  Statistics: {
    shortLabel: 'STAT',
    tone: 'forest',
  },
  Mathematics: {
    shortLabel: 'MATH',
    tone: 'terracotta',
  },
  Finance: {
    shortLabel: 'FINA',
    tone: 'slate',
  },
  Other: {
    shortLabel: 'OTHER',
    tone: 'stone',
  },
};

export const courses = [
  {
    code: 'RMSC1101',
    name: 'Elementary Concepts in Risk Management',
    rating: 5,
    faculty: 'Risk Management',
    topics: ['Programming in R', 'Statistical Paradox', 'Risk and Reward'],
  },
  {
    code: 'RMSC2001',
    name: 'Introduction to Risk Management',
    rating: 4,
    faculty: 'Risk Management',
    topics: ['Utility and Decision', 'Interest Rates and Bond', 'Financial Instruments'],
  },
  {
    code: 'RMSC4003',
    name: 'Statistical Modelling in Financial Markets',
    rating: 4,
    faculty: 'Risk Management',
    topics: ['Portfolio Theory and APT', 'Binomial Model and BSM', 'Stochastic Calculus'],
  },
  {
    code: 'CSCI1540',
    name: 'Fundamental Computing with C++',
    rating: 5,
    faculty: 'Computer Science',
    topics: ['Control Flow and Scope', 'Functions and Recursion', 'Arrays and Pointers'],
  },
  {
    code: 'CSCI2100',
    name: 'Data Structures',
    rating: 4,
    faculty: 'Computer Science',
    topics: ['Stack, Queue, Hash Table', 'Sorting', 'Trees and Graphs'],
  },
  {
    code: 'CSCI2720',
    name: 'Building Web Applications',
    rating: 3,
    faculty: 'Computer Science',
    topics: ['HTML, CSS, JavaScript', 'React and Node.js', 'MongoDB and API'],
  },
  {
    code: 'STAT1011',
    name: 'Introduction to Statistics',
    rating: 5,
    faculty: 'Statistics',
    topics: ['Normal Distribution', 'Confidence Intervals and Hypothesis Testing', 'Regression'],
  },
  {
    code: 'STAT2001',
    name: 'Basic Concepts in Statistics and Probability I',
    rating: 4,
    faculty: 'Statistics',
    topics: ['Discrete and Continuous Distribution', 'Transformation of Random Variable'],
  },
  {
    code: 'STAT2006',
    name: 'Basic Concepts in Statistics and Probability II',
    rating: 4,
    faculty: 'Statistics',
    topics: ['Point Estimation', 'Interval Estimation', 'Chi-square Goodness-of-Fit Tests'],
  },
  {
    code: 'STAT3007',
    name: 'Introduction to Stochastic Processes',
    rating: 3,
    faculty: 'Statistics',
    topics: ['Markov Chains', 'Birth and Death Processes', 'Brownian Motion'],
  },
  {
    code: 'MATH1010',
    name: 'University Mathematics',
    rating: 4,
    faculty: 'Mathematics',
    topics: ['Limits of Functions', 'Application of Derivatives', 'Techniques of Integration'],
  },
  {
    code: 'MATH1030',
    name: 'Linear Algebra I',
    rating: 4,
    faculty: 'Mathematics',
    topics: ['Gaussian Elimination', 'Matrices and Determinants', 'Linear Independence'],
  },
  {
    code: 'MATH2010',
    name: 'Advanced Calculus I',
    rating: 4,
    faculty: 'Mathematics',
    topics: [
      'Limits of Multi-Variable Functions',
      'Lagrange Multipliers',
      'Implicit Function Theorems',
    ],
  },
  {
    code: 'FINA2010',
    name: 'Financial Management',
    rating: 3,
    faculty: 'Finance',
    topics: ['Time Value of Money', 'Financial Statements', 'Valuation'],
  },
  {
    code: 'FINA3080',
    name: 'Investment Analysis and Portfolio Management',
    rating: 4,
    faculty: 'Finance',
    topics: ['Financial Markets', 'Equity Returns', 'Optimal Portfolios'],
  },
  {
    code: 'DSME1030',
    name: 'Economics for Business Students I',
    rating: 4,
    faculty: 'Other',
    topics: ['Supply and Demand', 'Game Theory', 'Consumer Theory'],
  },
  {
    code: 'ACCT1111',
    name: 'Foundation of Financial Accounting',
    rating: 4,
    faculty: 'Other',
    topics: ['Accrual Accounting', 'Presentation and Reporting', 'Financial Statement Analysis'],
  },
  {
    code: 'LSCI1001',
    name: 'Basic Concepts in Biological Sciences',
    rating: 5,
    faculty: 'Other',
    topics: ['Molecules of Life and Cells', 'Genetics and Evolution', 'Organisms and Environment'],
  },
];
