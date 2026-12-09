import { stat } from 'fs-extra';

export const isFile = (name: string) =>
	stat(name)
		.then(stats => stats.isFile())
		.catch(() => false);

export const isDir = (name: string) =>
	stat(name)
		.then(stats => stats.isDirectory())
		.catch(() => false);
