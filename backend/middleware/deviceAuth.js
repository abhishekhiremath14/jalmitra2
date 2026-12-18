export const deviceAuth = (req, res, next) => {
  const deviceToken = req.headers['x-device-token'];




  if (!deviceToken || deviceToken !== process.env.DEVICE_API_KEY) {
    return res.status(401).json({

      
      success: false,
      message: 'Unathorized device'
    });
  }

  next();
};