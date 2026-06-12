function entryCalculator (entrants) {
  var data = require('./data');
  if (!entrants || Object.keys(entrants).length === 0) return 0;
  var prices = data.prices;
  var adults = entrants.Adult || 0;
  var children = entrants.Child || 0;
  var seniors = entrants.Senior || 0;
  return +(adults * prices.Adult + children * prices.Child + seniors * prices.Senior).toFixed(2);
};

function schedule (dayName) {
  var data = require('./data');
  var hours = data.hours;
  function human(day) {
    var h = hours[day];
    if (h.open === 0 && h.close === 0) return 'CLOSED';
    return 'Open from ' + h.open + 'am until ' + h.close + 'pm';
  }
  if (!dayName) {
    var res = {};
    Object.keys(hours).forEach(function(day) { res[day] = human(day); });
    return res;
  }
  var o = {};
  o[dayName] = human(dayName);
  return o;
};

function animalCount (species) {
  var data = require('./data');
  var animals = data.animals;
  if (!species) {
    return animals.reduce(function(acc, a) {
      acc[a.name] = a.residents.length;
      return acc;
    }, {});
  }
  var found = animals.find(function(a) { return a.name === species; });
  return found ? found.residents.length : 0;
};

function animalMap (options) {
  var data = require('./data');
  var animals = data.animals;
  var locations = { NE: [], NW: [], SE: [], SW: [] };
  animals.forEach(function(a) {
    if (!options || !options.includeNames) {
      locations[a.location].push(a.name);
    } else {
      var names = a.residents
        .filter(function(r) { return !options.sex || r.sex === options.sex; })
        .map(function(r) { return r.name; });
      var obj = {};
      obj[a.name] = names;
      locations[a.location].push(obj);
    }
  });
  return locations;
};

function animalPopularity (rating) {
  var data = require('./data');
  var animals = data.animals;
  var map = animals.reduce(function(acc, a) {
    var key = String(a.popularity);
    if (!acc[key]) acc[key] = [];
    acc[key].push(a.name);
    return acc;
  }, {});
  if (rating) return map[String(rating)] || [];
  return map;
};

function animalsByIds (ids) {
  var data = require('./data');
  var animals = data.animals;
  if (!ids) return [];
  var idArray = Array.isArray(ids) ? ids : [ids];
  return animals.filter(function(a) { return idArray.indexOf(a.id) !== -1; });
};

function animalByName (animalName) {
  var data = require('./data');
  var animals = data.animals;
  if (!animalName) return {};
  for (var i = 0; i < animals.length; i++) {
    var a = animals[i];
    for (var j = 0; j < a.residents.length; j++) {
      var r = a.residents[j];
      if (r.name === animalName) {
        var res = { name: r.name, sex: r.sex, age: r.age, species: a.name };
        return res;
      }
    }
  }
  return {};
};

function employeesByIds (ids) {
  var data = require('./data');
  var employees = data.employees;
  if (!ids) return [];
  var idArray = Array.isArray(ids) ? ids : [ids];
  return employees.filter(function(e) { return idArray.indexOf(e.id) !== -1; });
};

function employeeByName (employeeName) {
  var data = require('./data');
  var employees = data.employees;
  if (!employeeName) return {};
  return employees.find(function(e) { return e.firstName === employeeName || e.lastName === employeeName; }) || {};
};

function managersForEmployee (idOrName) {
  var data = require('./data');
  var employees = data.employees;
  var emp = employees.find(function(e) { return e.id === idOrName || e.firstName === idOrName || e.lastName === idOrName; });
  if (!emp) return {};
  var managerNames = emp.managers.map(function(mid) {
    var m = employees.find(function(x) { return x.id === mid; });
    return m ? m.firstName + ' ' + m.lastName : mid;
  });
  return { id: emp.id, firstName: emp.firstName, lastName: emp.lastName, managers: managerNames, responsibleFor: emp.responsibleFor };
};

function employeeCoverage (idOrName) {
  var data = require('./data');
  var employees = data.employees;
  var animals = data.animals;
  function coverageFor(e) {
    var fullName = e.firstName + ' ' + e.lastName;
    var list = e.responsibleFor.map(function(aid) {
      var a = animals.find(function(x) { return x.id === aid; });
      return a ? a.name : aid;
    });
    var obj = {};
    obj[fullName] = list;
    return obj;
  }
  if (!idOrName) {
    return employees.reduce(function(acc, e) {
      var c = coverageFor(e);
      Object.keys(c).forEach(function(k) { acc[k] = c[k]; });
      return acc;
    }, {});
  }
  var emp = employees.find(function(e) { return e.id === idOrName || e.firstName === idOrName || e.lastName === idOrName; });
  if (!emp) return {};
  return coverageFor(emp);
};


module.exports = {
  entryCalculator: entryCalculator,
  schedule: schedule,
  animalCount: animalCount,
  animalMap: animalMap,
  animalPopularity: animalPopularity,
  animalsByIds: animalsByIds,
  animalByName: animalByName,
  employeesByIds: employeesByIds,
  employeeByName: employeeByName,
  managersForEmployee: managersForEmployee,
  employeeCoverage: employeeCoverage
}