# Plopimots' dictionary

Derived from two lexicons:

- **Lexique 3.83** (<http://www.lexique.org>), Boris New, Christophe Pallier et al., distributed under the
  [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/) licence: the
  spellings met in a corpus of films and books, with their frequency.
- **Morphalou 3.1** (<https://www.ortolang.fr/market/lexicons/morphalou>), ATILF CNRS, distributed under the
  [Lesser General Public License for Linguistic Resources](http://infolingu.univ-mlv.fr/DonneesLinguistiques/Lexiques-Grammaires/lgpllr.html)
  (LGPL-LR): every inflected form of its lemmas.

Changes: only the spellings were kept, written upper case without accents (Œ → OE, Æ → AE), those with a hyphen, an
apostrophe, a space or a digit left out, 2 to 12 letters, at least one vowel, without the words of
`games/letters/data/fr/exclude.txt` and the forms whose lemmas are all in it; from Morphalou, without the spellings
with a capital letter, the words under 4 letters, and the words of 4 or 5 letters only one of its sources has. Each
word is followed by Plopi's strength band, from its frequency in Lexique; a word only Morphalou has carries none.
Built by `scripts/letters-dict.py`.

This derived list is shared under the licences of both sources, CC BY-SA 4.0 and LGPL-LR.
