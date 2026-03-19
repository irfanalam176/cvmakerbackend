import cvTemplates from "../utils/template.js";

export const getCVTemplates = (req, res) => {
  console.log("Route hit");
  
  try {
    const { type } = req.query;

    if (!type || !cvTemplates[type]) {
      return res.status(400).json({
        success: false,
        message: "Invalid CV type",
      });
    }

    const host = req.headers.host;

    const templates = cvTemplates[type].map(t => ({
      id: t.id,
      templateKey: t.key,
      image: `${t.image}`,
    }));

    res.json({
      success: true,
      data: templates,
    });
  } catch (error) {
    // console.error("Error fetching templates:", error);
    res.status(500).json({
      success: false,
      message: "Unable to load CV templates. Please try again.",
    });
  }
};
