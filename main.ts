import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', "I read all three paragraphs twice, but I was trapped under a sleeping cat with 3% battery and one free thumb, so 'k' came out like a hostage note.", 'utf8');
