import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCheckCircle,
  FaTrashAlt,
  FaEdit,
  FaPlus,
  FaBullseye,
  FaPrayingHands,
  FaQuran,
  FaHandHoldingHeart,
} from "react-icons/fa";

const Goals = () => {
  const [goals, setGoals] = useState([]);
  const [newGoalText, setNewGoalText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  // Load goals from localStorage on mount
  useEffect(() => {
    const storedGoals = localStorage.getItem("dailyDeenGoals");
    if (storedGoals) {
      setGoals(JSON.parse(storedGoals));
    } else {
      // Sample default goals for new users
      const defaultGoals = [
        { id: 1, text: "Pray Fajr on time", completed: false, createdAt: Date.now() },
        { id: 2, text: "Read 1 page of Quran with translation", completed: false, createdAt: Date.now() },
        { id: 3, text: "Recite 33x SubhanAllah", completed: false, createdAt: Date.now() },
        { id: 4, text: "Give Sadaqah (even a small amount)", completed: false, createdAt: Date.now() },
      ];
      setGoals(defaultGoals);
      localStorage.setItem("dailyDeenGoals", JSON.stringify(defaultGoals));
    }
  }, []);

  // Save to localStorage whenever goals change
  useEffect(() => {
    if (goals.length > 0 || localStorage.getItem("dailyDeenGoals")) {
      localStorage.setItem("dailyDeenGoals", JSON.stringify(goals));
    }
  }, [goals]);

  // Add a new goal
  const addGoal = (e) => {
    e.preventDefault();
    if (newGoalText.trim() === "") return;
    const newGoal = {
      id: Date.now(),
      text: newGoalText.trim(),
      completed: false,
      createdAt: Date.now(),
    };
    setGoals([...goals, newGoal]);
    setNewGoalText("");
  };

  // Toggle completion
  const toggleComplete = (id) => {
    setGoals(
      goals.map((goal) =>
        goal.id === id ? { ...goal, completed: !goal.completed } : goal
      )
    );
  };

  // Delete goal
  const deleteGoal = (id) => {
    setGoals(goals.filter((goal) => goal.id !== id));
    if (editingId === id) setEditingId(null);
  };

  // Start editing
  const startEdit = (id, currentText) => {
    setEditingId(id);
    setEditText(currentText);
  };

  // Save edited goal
  const saveEdit = (id) => {
    if (editText.trim() === "") return;
    setGoals(
      goals.map((goal) =>
        goal.id === id ? { ...goal, text: editText.trim() } : goal
      )
    );
    setEditingId(null);
    setEditText("");
  };

  const completedCount = goals.filter((g) => g.completed).length;
  const totalCount = goals.length;
  const progressPercent = totalCount === 0 ? 0 : (completedCount / totalCount) * 100;

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
    exit: { x: -100, opacity: 0, transition: { duration: 0.2 } },
  };

  return (
    <section className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-gray-800"
          >
            My Spiritual Goals
          </motion.h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-3 rounded-full" />
          <p className="text-gray-600 mt-3 flex items-center justify-center gap-2">
            <FaBullseye className="text-yellow-500" />
            Set, track, and achieve daily acts of worship
          </p>
        </div>

        {/* Overall Progress Card */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-xl shadow-md p-5 mb-8 border-t-4 border-yellow-400"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <FaPrayingHands className="text-emerald-600 text-3xl" />
              <div>
                <p className="text-gray-500 text-sm">Completed Goals</p>
                <p className="text-2xl font-bold text-gray-800">
                  {completedCount} / {totalCount}
                </p>
              </div>
            </div>
            <div className="flex-1 w-full">
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-emerald-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="text-right text-xs text-gray-500 mt-1">
                {Math.round(progressPercent)}% complete
              </p>
            </div>
          </div>
        </motion.div>

        {/* Add New Goal Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={addGoal}
          className="mb-8 flex flex-col sm:flex-row gap-3"
        >
          <input
            type="text"
            placeholder="e.g., Pray Dhuhr on time, Read 1 page of Quran..."
            value={newGoalText}
            onChange={(e) => setNewGoalText(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 shadow-md"
          >
            <FaPlus /> Add Goal
          </motion.button>
        </motion.form>

        {/* Goals List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-3"
        >
          <AnimatePresence>
            {goals.length === 0 ? (
              <motion.div
                variants={itemVariants}
                className="text-center py-12 bg-white rounded-xl"
              >
                <FaHandHoldingHeart className="text-gray-300 text-5xl mx-auto mb-3" />
                <p className="text-gray-500">No goals yet. Add your first goal above!</p>
              </motion.div>
            ) : (
              goals.map((goal) => (
                <motion.div
                  key={goal.id}
                  variants={itemVariants}
                  exit="exit"
                  className={`bg-white rounded-xl shadow-sm border-l-4 ${
                    goal.completed ? "border-yellow-400" : "border-emerald-500"
                  } p-4 transition-all hover:shadow-md`}
                >
                  {editingId === goal.id ? (
                    // Edit mode
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="flex-1 px-3 py-1 border border-gray-300 rounded-md focus:ring-emerald-500"
                        autoFocus
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => saveEdit(goal.id)}
                          className="bg-emerald-500 text-white px-4 py-1 rounded-md text-sm"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="bg-gray-200 text-gray-700 px-4 py-1 rounded-md text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    // View mode
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3 flex-1">
                        <button
                          onClick={() => toggleComplete(goal.id)}
                          className="focus:outline-none"
                        >
                          {goal.completed ? (
                            <FaCheckCircle className="text-yellow-500 text-2xl" />
                          ) : (
                            <div className="w-6 h-6 rounded-full border-2 border-gray-300 hover:border-emerald-500 transition" />
                          )}
                        </button>
                        <span
                          className={`text-gray-800 ${
                            goal.completed ? "line-through text-gray-400" : ""
                          }`}
                        >
                          {goal.text}
                        </span>
                      </div>
                      <div className="flex gap-2 ml-9 sm:ml-0">
                        <button
                          onClick={() => startEdit(goal.id, goal.text)}
                          className="text-blue-500 hover:text-blue-600 transition"
                          aria-label="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => deleteGoal(goal.id)}
                          className="text-red-500 hover:text-red-600 transition"
                          aria-label="Delete"
                        >
                          <FaTrashAlt />
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </motion.div>

        {/* Islamic reminder */}
        <div className="mt-8 p-4 bg-white rounded-xl shadow-md text-center border-t-2 border-yellow-400">
          <FaQuran className="text-emerald-500 text-xl inline-block mr-2" />
          <span className="text-gray-600 text-sm">
            "And worship your Lord until there comes to you the certainty (death)." (Quran 15:99)
          </span>
        </div>
      </div>
    </section>
  );
};

export default Goals;