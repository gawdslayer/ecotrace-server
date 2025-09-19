import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Sample eco-habits data
const habits = [
  {
    id: 1,
    name: 'Recycle Plastic',
    description: 'Properly sort and recycle plastic containers and bottles',
    category: 'Waste Reduction',
    impact: 15
  },
  {
    id: 2,
    name: 'Use Public Transport',
    description: 'Choose bus, train, or bike instead of driving',
    category: 'Transportation',
    impact: 25
  },
  {
    id: 3,
    name: 'Turn Off Lights',
    description: 'Switch off lights when leaving a room',
    category: 'Energy Saving',
    impact: 10
  },
  {
    id: 4,
    name: 'Reusable Water Bottle',
    description: 'Use a reusable water bottle instead of single-use plastic',
    category: 'Waste Reduction',
    impact: 20
  },
  {
    id: 5,
    name: 'Plant-Based Meal',
    description: 'Choose a plant-based meal for lunch or dinner',
    category: 'Food',
    impact: 30
  },
  {
    id: 6,
    name: 'Unplug Electronics',
    description: 'Unplug devices when not in use to save energy',
    category: 'Energy Saving',
    impact: 12
  }
];

// Sample users data
const users = [
  {
    id: 1,
    username: 'EcoWarrior2024',
    email: 'eco@example.com',
    totalImpactPoints: 1250,
    joinedDate: '2024-01-15',
    trackedHabits: [1, 2, 3, 5]
  },
  {
    id: 2,
    username: 'GreenGuardian',
    email: 'green@example.com',
    totalImpactPoints: 950,
    joinedDate: '2024-02-01',
    trackedHabits: [2, 4, 6]
  },
  {
    id: 3,
    username: 'NatureLover',
    email: 'nature@example.com',
    totalImpactPoints: 800,
    joinedDate: '2024-01-30',
    trackedHabits: [1, 3, 4]
  },
  {
    id: 4,
    username: 'SustainableSam',
    email: 'sam@example.com',
    totalImpactPoints: 750,
    joinedDate: '2024-02-10',
    trackedHabits: [2, 5, 6]
  },
  {
    id: 5,
    username: 'ClimateChampion',
    email: 'climate@example.com',
    totalImpactPoints: 680,
    joinedDate: '2024-02-15',
    trackedHabits: [1, 4, 5]
  }
];

// Sample challenges data
const challenges = [
  {
    id: 1,
    name: 'Plastic-Free Week',
    description: 'Eliminate single-use plastics for 7 days',
    duration: '7 days',
    participants: 234,
    reward: 100
  },
  {
    id: 2,
    name: 'Energy Saving Month',
    description: 'Reduce energy consumption by 20% this month',
    duration: '30 days',
    participants: 156,
    reward: 250
  },
  {
    id: 3,
    name: 'Green Commute Challenge',
    description: 'Use sustainable transportation for 2 weeks',
    duration: '14 days',
    participants: 89,
    reward: 150
  }
];

// Authentication endpoints
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  // Mock authentication - in real app, check against database with hashed passwords
  const user = users.find(u => u.email === email);
  
  if (!user || password !== 'password123') {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // Return user without password
  const { password: _, ...userWithoutPassword } = { ...user, password: 'password123' };
  res.json({ user: userWithoutPassword });
});

app.post('/api/auth/signup', (req, res) => {
  const { username, email, password } = req.body;
  
  // Check if user already exists
  const existingUser = users.find(u => u.email === email || u.username === username);
  if (existingUser) {
    return res.status(400).json({ error: 'User already exists' });
  }
  
  // Create new user
  const newUser = {
    id: users.length + 1,
    username,
    email,
    totalImpactPoints: 0,
    joinedDate: new Date().toISOString().split('T')[0],
    trackedHabits: []
  };
  
  users.push(newUser);
  res.json({ user: newUser });
});

// Existing API Routes
app.get('/api/habits', (req, res) => {
  res.json(habits);
});

app.get('/api/users', (req, res) => {
  res.json(users);
});

app.get('/api/challenges', (req, res) => {
  res.json(challenges);
});

app.get('/api/user/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

// Habit tracking endpoints
app.post('/api/habits/track', (req, res) => {
  const { userId, habitId } = req.body;
  
  const user = users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const habit = habits.find(h => h.id === habitId);
  if (!habit) {
    return res.status(404).json({ error: 'Habit not found' });
  }
  
  if (!user.trackedHabits.includes(habitId)) {
    user.trackedHabits.push(habitId);
  }
  
  res.json({ message: 'Habit tracked successfully', user });
});

app.post('/api/habits/untrack', (req, res) => {
  const { userId, habitId } = req.body;
  
  const user = users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  user.trackedHabits = user.trackedHabits.filter(id => id !== habitId);
  
  res.json({ message: 'Habit untracked successfully', user });
});

app.post('/api/habits/complete', (req, res) => {
  const { userId, habitId } = req.body;
  
  const user = users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const habit = habits.find(h => h.id === habitId);
  if (!habit) {
    return res.status(404).json({ error: 'Habit not found' });
  }
  
  if (!user.trackedHabits.includes(habitId)) {
    return res.status(400).json({ error: 'Habit not tracked by user' });
  }
  
  // Add points to user
  user.totalImpactPoints += habit.impact;
  
  res.json({ 
    message: 'Habit completed successfully', 
    pointsEarned: habit.impact,
    newTotal: user.totalImpactPoints,
    user 
  });
});

// Challenge participation endpoints
app.post('/api/challenges/join', (req, res) => {
  const { userId, challengeId } = req.body;
  
  const user = users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const challenge = challenges.find(c => c.id === challengeId);
  if (!challenge) {
    return res.status(404).json({ error: 'Challenge not found' });
  }
  
  // Add user to challenge participants (mock - in real app, track in database)
  challenge.participants += 1;
  
  res.json({ 
    message: 'Challenge joined successfully', 
    challenge,
    user 
  });
});

app.post('/api/challenges/leave', (req, res) => {
  const { userId, challengeId } = req.body;
  
  const user = users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const challenge = challenges.find(c => c.id === challengeId);
  if (!challenge) {
    return res.status(404).json({ error: 'Challenge not found' });
  }
  
  // Remove user from challenge participants (mock)
  if (challenge.participants > 0) {
    challenge.participants -= 1;
  }
  
  res.json({ 
    message: 'Challenge left successfully', 
    challenge,
    user 
  });
});

// Update user profile endpoint
app.put('/api/user/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const updates = req.body;
  
  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  // Update user with new data
  users[userIndex] = { ...users[userIndex], ...updates };
  
  res.json({ message: 'User updated successfully', user: users[userIndex] });
});

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Also accessible at http://192.168.0.88:${PORT}`);
  
  // For production deployment
  if (process.env.NODE_ENV === 'production') {
    console.log(`Production server running on port ${PORT}`);
  }
});