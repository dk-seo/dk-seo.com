import { ConfigService } from './config.service';
import { PrismService } from './prism.service';
import { UtilityService } from './utility.service';

export const services = [ConfigService, PrismService, UtilityService];

export * from './config.service';
export * from './prism.service';
export * from './utility.service';
