const Reply = require("../models/Reply");
const Submission = require("../models/Submission");
const User = require("../models/User");
const Transaction = require("../models/Transaction");

// exports.createReply = async (req, res) => {
//   try {
//     const user = req.user;
//     const submissionId = req.params.id;
//     const { transactionId, amount } = req.body;

//     if (!transactionId || !amount) {
//       return res.status(400).json({ message: "transactionId and amount are required" });
//     }

//     const submission = await Submission.findById(submissionId);
//     if (!submission) return res.status(404).json({ message: "Submission not found" });

//     const reply = new Reply({
//       submission: submissionId,
//       user: user._id,
//       transactionId,
//       amount
//     });

//     await reply.save();
//     return res.status(201).json(reply);
//   } catch (err) {
//     console.error("CREATE REPLY ERROR:", err);
//     return res.status(500).json({ message: "Server error" });
//   }
// };

exports.createReply = async (req, res) => {
  try {
    const user = req.user;
    const submissionId = req.params.id;
    const { transactionId, amount } = req.body;

    if (!transactionId || !amount) {
      return res.status(400).json({ message: "transactionId and amount are required" });
    }

    const submission = await Submission.findById(submissionId);
    if (!submission) {
      return res.status(404).json({ message: "Submission not found" });
    }

    // FIXED: Ensure amount is stored as a number, not string
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({ message: "Invalid amount provided" });
    }

    const reply = new Reply({
      submission: submissionId,
      user: user._id,
      transactionId,
      amount: numericAmount, // Store as number
      image: req.file ? req.file.path : null
    });

    await reply.save();
    return res.status(201).json({
      success: true,
      message: "Reply created successfully",
      data: reply
    });

  } catch (err) {
    console.error("CREATE REPLY ERROR:", err);
    return res.status(500).json({ message: "Server error" });
  }
};


// Get replies for a submission
exports.getRepliesForSubmission = async (req, res) => {
  try {
    const submissionId = req.params.id;
    // If admin, return all replies. If user, return only their replies.
    if (req.adminId) {
      const replies = await Reply.find({ submission: submissionId }).populate('user', 'email name').sort({ createdAt: -1 });
      return res.json(replies);
    } else if (req.user && req.user._id) {
      const replies = await Reply.find({ submission: submissionId, user: req.user._id }).sort({ createdAt: -1 });
      return res.json(replies);
    } else {
      return res.status(401).json({ message: "Unauthorized" });
    }
  } catch (err) {
    console.error("GET REPLIES ERROR:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Get all pending replies for admin to review
exports.getAllPendingReplies = async (req, res) => {
  try {
    const status = req.query.status || "PENDING";
    const replies = await Reply.find({ status: status.toUpperCase() })
      .populate('user', 'email name balance')
      .populate('submission', 'text imagePath')
      .sort({ createdAt: -1 });
    return res.json(replies);
  } catch (err) {
    console.error("GET ALL PENDING REPLIES ERROR:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.approveReply = async (req, res) => {
  try {
    const replyId = req.params.replyId;
    const reply = await Reply.findById(replyId).populate('user');
    if (!reply) return res.status(404).json({ message: "Reply not found" });

    if (reply.status === "APPROVED") {
      return res.status(400).json({ message: "Reply already approved" });
    }

    // Update user balance
    const user = await User.findById(reply.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // FIXED: Add debugging logs and ensure proper number handling
    console.log('BEFORE APPROVAL:');
    console.log('User current balance:', user.balance, 'Type:', typeof user.balance);
    console.log('Reply amount to add:', reply.amount, 'Type:', typeof reply.amount);

    // Ensure both values are numbers
    const currentBalance = parseFloat(user.balance) || 0;
    const amountToAdd = parseFloat(reply.amount);

    if (isNaN(amountToAdd)) {
      return res.status(400).json({ message: "Invalid reply amount" });
    }

    // Calculate new balance
    const newBalance = currentBalance + amountToAdd;
    
    console.log('Calculated new balance:', newBalance);
    
    // Update user balance
    user.balance = newBalance;
    await user.save();

    console.log('AFTER APPROVAL:');
    console.log('User updated balance:', user.balance);

    // Create transaction record
    const transaction = new Transaction({
      user: user._id,
      type: "ADMIN_ADJUST",
      amount: amountToAdd, // Use the parsed amount
      description: `Payment approved - Transaction ID: ${reply.transactionId}`,
      meta: {
        replyId: reply._id,
        transactionId: reply.transactionId,
        previousBalance: currentBalance,
        newBalance: newBalance
      }
    });
    await transaction.save();

    // Update reply status
    reply.status = "APPROVED";
    reply.reviewedBy = req.adminId || null;
    reply.reviewedAt = new Date();
    await reply.save();

    return res.json({ 
      message: "Reply approved and balance updated",
      reply,
      previousBalance: currentBalance,
      amountAdded: amountToAdd,
      newBalance: user.balance,
      transaction
    });
  } catch (err) {
    console.error("APPROVE REPLY ERROR:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.declineReply = async (req, res) => {
  try {
    const replyId = req.params.replyId;
    const reply = await Reply.findById(replyId);
    if (!reply) return res.status(404).json({ message: "Reply not found" });

    reply.status = "DECLINED";
    reply.reviewedBy = req.adminId || null;
    reply.reviewedAt = new Date();

    await reply.save();
    return res.json(reply);
  } catch (err) {
    console.error("DECLINE REPLY ERROR:", err);
    return res.status(500).json({ message: "Server error" });
  }
};