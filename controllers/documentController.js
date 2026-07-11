const Document = require('../models/documentModel');

const welcomeCode = `Welcome to WasteBin!

Use the commands in top right corner
to create a new file to share with others.`;

exports.home = (req, res) => {
  res.render('code-display', { code: welcomeCode, language: 'plaintext' });
};

exports.newDocument = (req, res) => {
  res.render('new');
};

exports.listDocuments = async (req, res) => {
  try {
    const documents = await Document.find().sort({ createdAt: -1 });
    res.render('list', { list: documents });
  } catch (error) {
    res.redirect('/');
  }
};

exports.saveDocument = async (req, res) => {
  const value = req.body.value;

  try {
    const document = await Document.create({ value });
    res.redirect(`/${document.id}`);
  } catch (error) {
    res.render('new', { value });
  }
};

exports.duplicateDocument = async (req, res) => {
  const id = req.params.id;

  try {
    const document = await Document.findById(id);

    if (!document) {
      return res.redirect('/');
    }

    res.render('new', { value: document.value });
  } catch (error) {
    res.redirect(`/${id}`);
  }
};

exports.showDocument = async (req, res) => {
  const id = req.params.id;

  try {
    const document = await Document.findById(id);

    if (!document) {
      return res.redirect('/');
    }

    res.render('code-display', { code: document.value, id, hostname: req.app.get('hostname'), port: req.app.get('port') });
  } catch (error) {
    res.redirect('/');
  }
};

exports.editDocument = async (req, res) => {
  const id = req.params.id;

  try {
    const document = await Document.findById(id);

    if (!document) {
      return res.redirect('/');
    }

    res.render('edit', { value: document.value, id, hostname: req.app.get('hostname'), port: req.app.get('port') });
  } catch (error) {
    res.redirect('/');
  }
};

exports.updateDocument = async (req, res) => {
  const id = req.params.id;
  const value = req.body.value;

  try {
    await Document.findByIdAndUpdate(
      id,
      { value },
      { new: true, runValidators: true },
    );
    res.redirect(`/${id}`);
  } catch (error) {
    res.redirect(`/${id}`);
  }
};

exports.deleteDocument = async (req, res) => {
  const id = req.params.id;

  try {
    await Document.findByIdAndDelete(id);
    res.status(200).json({ message: 'Successfully deleted' });
  } catch (error) {
    res.redirect('/');
  }
};
