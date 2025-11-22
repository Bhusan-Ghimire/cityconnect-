import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Issue from './models/Issue.js';
import User from './models/User.js';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://ssssgggg550:Bhusanpass@cluster0.zzld01g.mongodb.net/antigravity', {
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
        });
        console.log('MongoDB Connected Successfully');
    } catch (err) {
        console.error('MongoDB Connection Error Details:', err);
    }
};
connectDB();

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
    try {
        const { email, password, role } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ email, password: hashedPassword, role });
        await user.save();

        // Auto-login: Generate token
        const token = jwt.sign({ id: user._id, role: user.role }, 'secret_key', { expiresIn: '1h' });
        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: { id: user._id, email: user.email, role: user.role }
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'User not found' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

        const token = jwt.sign({ id: user._id, role: user.role }, 'secret_key', { expiresIn: '1h' });
        res.json({ token, user: { id: user._id, email: user.email, role: user.role } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET all issues
app.get('/api/issues', async (req, res) => {
    try {
        const issues = await Issue.find().sort({ upvotes: -1 });
        res.json(issues);
    } catch (err) {
        console.error('Error in /api/issues:', err);
        res.status(500).json({ message: err.message });
    }
});

// POST new issue
app.post('/api/issues', async (req, res) => {
    const issue = new Issue({
        title: req.body.title,
        description: req.body.description,
        location: req.body.location,
        createdBy: req.body.createdBy,
    });

    try {
        const newIssue = await issue.save();
        res.status(201).json(newIssue);
    } catch (err) {
        console.error('Error in POST /api/issues:', err);
        res.status(400).json({ message: err.message });
    }
});

// PATCH toggle vote
app.patch('/api/issues/:id/vote', async (req, res) => {
    try {
        const { userId } = req.body;
        const issue = await Issue.findById(req.params.id);
        if (!issue) return res.status(404).json({ message: 'Issue not found' });

        const index = issue.upvotedBy.indexOf(userId);
        if (index === -1) {
            // Upvote
            issue.upvotedBy.push(userId);
            issue.upvotes += 1;
        } else {
            // Unvote
            issue.upvotedBy.splice(index, 1);
            issue.upvotes -= 1;
        }

        const updatedIssue = await issue.save();
        res.json(updatedIssue);
    } catch (err) {
        console.error('Error in PATCH /api/issues/:id/vote:', err);
        res.status(500).json({ message: err.message });
    }
});

// PATCH status (Mayor only)
app.patch('/api/issues/:id/status', async (req, res) => {
    try {
        const issue = await Issue.findById(req.params.id);
        if (!issue) return res.status(404).json({ message: 'Issue not found' });

        if (req.body.status) {
            issue.status = req.body.status;
        }

        const updatedIssue = await issue.save();
        res.json(updatedIssue);
    } catch (err) {
        console.error('Error in PATCH /api/issues/:id/status:', err);
        res.status(500).json({ message: err.message });
    }
});

// DELETE issue (only by creator)
app.delete('/api/issues/:id', async (req, res) => {
    try {
        const { userEmail } = req.body;
        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({ message: 'Issue not found' });
        }

        // Check if the user is the creator
        if (issue.createdBy !== userEmail) {
            return res.status(403).json({ message: 'You can only delete your own issues' });
        }

        await Issue.findByIdAndDelete(req.params.id);
        res.json({ message: 'Issue deleted successfully' });
    } catch (err) {
        console.error('Error deleting issue:', err);
        res.status(500).json({ message: err.message });
    }
});

// POST forward issue (Mock Email)
app.post('/api/issues/:id/forward', async (req, res) => {
    try {
        const { email, message } = req.body;
        const issue = await Issue.findById(req.params.id);
        if (!issue) return res.status(404).json({ message: 'Issue not found' });

        console.log(`[EMAIL SENT]`);
        console.log(`To: ${email}`);
        console.log(`Subject: Fwd: ${issue.title}`);
        console.log(`Message: ${message}`);
        console.log(`Issue Details: ${issue.description}`);

        res.json({ message: 'Email forwarded successfully' });
    } catch (err) {
        console.error('Error forwarding email:', err);
        res.status(500).json({ message: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
