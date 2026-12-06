import { LIB_SOURCE, libHello } from '#/lib';
import { ALIAS_SOURCE, aliasHello } from '@/alias';

export { LIB_SOURCE, ALIAS_SOURCE };

export function describeSources(): string
{
	return `${libHello()} / ${aliasHello()}`;
}

export default describeSources;
