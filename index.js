function greet (name) {
  return 'Hello, ' + name + '!';
}

// Bug volontaire: Erreur de syntaxe sur la ligne suivante (il manque une parenthèse)
console.log(greet("World");

module.exports = greet;
