/*
Manuel (CommonJS) vs Otomatik (ES Modules)
------------------------------------------------------------------------------------------------------------
CommonJS (CJS - require/module.exports): Bu ise manuel vitesli eski ama hala çok yaygın olan bir arabadır.
----------------------------------------------------------------------------------------------------------------
module.exports (Dışa Aktarma):

const topla = (a, b) => a + b;
const carp = (a, b) => a * b;
module.exports = {
  toplamaIslemi: topla,
  carpmaIslemi: carp
}

module.exports = Kullanici;

----------------------------------------------------------------------------------------------------------------
require() (İçe Aktarma)
const matematik = require('./yardimcilar.js');

const mongoose = require('mongoose');

**************************************************************************************************************************
**************************************************************************************************************************
Modern JavaScript (ESM - import/export): Bu, otomatik vitesli modern bir arabadır.
Kullanması kolay, verimli ve gelecektir. Yeni bir araba alacak herkes bunu tercih etmeli.
----------------------------------------------------------------------------------------------------------------
export (Dışa Aktarma - Modern Yöntem)
// Birden çok şeyi dışa aktarmak (Named Exports)
export const topla = (a, b) => a + b;
export const carp = (a, b) => a * b;

// Tek bir şeyi "Varsayılan" olarak dışa aktarmak (Default Export)
export default Kullanici;
---------------------------------------------------------------
import (İçe Aktarma - Modern Yöntem)
// Named export'ları süslü parantez içinde içe aktarmak
import { topla, carp } from './yardimcilar.js';

// "Varsayılan" olarak aktarılanı doğrudan içe aktarmak
import mongoose from 'mongoose';


*/


