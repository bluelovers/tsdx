import { PackageJson } from '../types';
import { paths } from '../app-constants';
import { readJSONSync } from 'fs-extra';

let appPackageJson: PackageJson;

try
{
	appPackageJson = readJSONSync(paths.appPackageJson);
}
catch (e)
{}

export { appPackageJson }
