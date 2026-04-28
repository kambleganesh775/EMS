import { prisma } from '../index.js';

// Get all candidates
export const getCandidates = async (req, res) => {
  try {
    const candidates = await prisma.candidate.findMany();
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Add a candidate
export const addCandidate = async (req, res) => {
  try {
    const candidateData = req.body;
    const candidate = await prisma.candidate.create({
      data: candidateData,
    });
    res.status(201).json(candidate);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update a candidate
export const updateCandidate = async (req, res) => {
  try {
    const { id } = req.params;
    const candidateData = req.body;
    const candidate = await prisma.candidate.update({
      where: { id: parseInt(id) },
      data: candidateData,
    });
    res.json(candidate);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete a candidate
export const deleteCandidate = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.candidate.delete({
      where: { id: parseInt(id) },
    });
    res.json({ message: 'Candidate deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
