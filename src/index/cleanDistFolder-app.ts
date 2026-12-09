import { remove } from 'fs-extra';
import { paths } from '../app-constants';

export async function cleanDistFolder()
{
	await remove(paths.appDist);
}
