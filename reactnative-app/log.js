/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
const log = console.log;
console.log = (...args) => {
  log(...args);
  process.stdout.write(args.join(' ') + '\n');
};
