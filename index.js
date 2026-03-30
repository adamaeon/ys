/**
 * ys
 *
 * @author adamaeon
 * @license MPL-2.0
 * @see https://github.com/adamaeon/ys
 */

'use strict';

module.exports = {
  name: 'ys',
  version: require('./package.json').version,
  description: 'ys — a module by adamaeon',
  author: 'adamaeon',

  /**
   * Initialize ys
   */
  init: function () {
    console.log('ys initialized');
    return true;
  },

  /**
   * Get module info
   */
  info: function () {
    return {
      name: this.name,
      version: this.version,
      author: this.author,
      license: 'MPL-2.0',
      repository: 'https://github.com/adamaeon/ys'
    };
  }
};
