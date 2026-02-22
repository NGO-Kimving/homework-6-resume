const express = require('express');
const { engine } = require('express-handlebars');

const app = express();
const PORT = 3000;

// Configure Handlebars as the view engine
app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout: 'main',
    // Define the custom 'section' helper
    helpers: {
        section: function(name, options) {
            if (!this._sections) this._sections = {};
            this._sections[name] = options.fn(this);
            return null;
        }
    }
}));
app.set('view engine', 'hbs');
app.set('views', './views');

// Route to render the resume
app.get('/', (req, res) => {
    // Render Context: The data passed to the view
    const resumeData = {
        name: "Kimving",
        role: "Information Technology Management (ITM) Student",
        isLookingForJob: true,
        hasWorkExperience: false,
        skills: [
            "JavaScript",
            "HTML",
            "CSS",
            "React"
        ]
    };

    res.render('home', resumeData);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});