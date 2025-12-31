// Backend endpoint for /user/my-referrer and /api/referrals/my-earnings
// Add this to your user routes file (usually routes/user.js or similar)

// GET /user/my-referrer - Get the user who referred this user
exports.getMyReferrer = async (req, res) => {
  try {
    const userId = req.user._id; // from auth middleware
    
    // Find current user and populate referrer
    const user = await User.findById(userId)
      .populate("referrer", "name email referralCode referralId balance createdAt")
      .lean();
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    if (!user.referrer) {
      return res.json({
        message: "No referrer found",
        hasReferrer: false,
        referrer: null
      });
    }
    
    res.json({
      message: "Referrer details",
      hasReferrer: true,
      referrer: {
        id: user.referrer._id,
        name: user.referrer.name,
        email: user.referrer.email,
        referralCode: user.referrer.referralCode,
        referralId: user.referrer.referralId,
        balance: user.referrer.balance,
        joinedAt: user.referrer.createdAt
      }
    });

  } catch (err) {
    console.log("GET MY REFERRER ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/referrals/my-earnings - Get earnings with commission structure
exports.getMyEarnings = async (req, res) => {
  try {
    const userId = req.user._id; // from auth middleware
    
    // Find current user
    const user = await User.findById(userId).lean();
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Calculate commission data by levels
    const levels = [
      {
        level: 1,
        commissionPercentage: 10,
        totalUsers: 0, // Replace with actual count from your downline
        totalEarnings: 0, // Replace with actual earnings calculation
        users: [] // Replace with actual users array
      },
      {
        level: 2,
        commissionPercentage: 20,
        totalUsers: 0,
        totalEarnings: 0,
        users: []
      },
      {
        level: 3,
        commissionPercentage: 30,
        totalUsers: 0,
        totalEarnings: 0,
        users: []
      }
    ];

    // Get last plan purchase (replace with actual query)
    const lastPlanPurchase = null; // Query your purchases/transactions table

    // Get last withdrawal (replace with actual query)
    const lastWithdrawal = null; // Query your withdrawals table

    // Calculate total earnings across all levels
    const totalEarnings = levels.reduce((sum, level) => sum + level.totalEarnings, 0);

    return res.json({
      success: true,
      myReferralCode: user.referralCode || user.referralId?.toString() || user._id.toString(),
      myReferralId: user.referralId || user._id,
      totalEarnings,
      lastPlanPurchase,
      lastWithdrawal,
      levels
    });

  } catch (err) {
    console.log("GET MY EARNINGS ERROR:", err);
    res.status(500).json({ 
      success: false, 
      message: "Server error", 
      error: err.message 
    });
  }
};

// Don't forget to add the routes in your routes file:
// router.get('/my-referrer', authenticateToken, getMyReferrer);
// router.get('/referrals/my-earnings', authenticateToken, getMyEarnings);