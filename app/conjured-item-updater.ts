import { Item } from './gilded-rose';
import { BaseItemUpdater } from './base-item-updater';

const DAILY_LOSS = 2;

export class ConjuredItemUpdater extends BaseItemUpdater {
  protected updateQualityForTheDay(item: Item): void {
    this.decreaseQuality(item, DAILY_LOSS);
  }

  protected updateQualityOnceExpired(item: Item): void {
    this.decreaseQuality(item, DAILY_LOSS);
  }
}