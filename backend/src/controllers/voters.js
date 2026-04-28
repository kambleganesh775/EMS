import { prisma } from '../index.js';

// Get all voters
export const getVoters = async (req, res) => {
  try {
    const voters = await prisma.voter.findMany();
    res.json(voters);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Add a voter
export const addVoter = async (req, res) => {
  try {
    const voterData = req.body;
    const voter = await prisma.voter.create({
      data: voterData,
    });
    res.status(201).json(voter);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update a voter
export const updateVoter = async (req, res) => {
  try {
    const { id } = req.params;
    const voterData = req.body;
    const voter = await prisma.voter.update({
      where: { id: parseInt(id) },
      data: voterData,
    });
    res.json(voter);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete a voter
export const deleteVoter = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.voter.delete({
      where: { id: parseInt(id) },
    });
    res.json({ message: 'Voter deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
