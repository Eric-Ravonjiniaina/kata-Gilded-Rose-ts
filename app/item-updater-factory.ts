import { Item } from './gilded-rose';
import { ItemUpdater } from './item-updater';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { DegradingItemUpdater } from './degrading-item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';
const CONJURED_PREFIX = 'Conjured';

const NORMAL_DAILY_RATE = 1;
const CONJURED_DAILY_RATE = 2;

/**
 * Chooses the ItemUpdater matching an item.
 */
export class ItemUpdaterFactory {
  // No prototype: an item named "constructor" or "toString" must not match an inherited property.
  private readonly updatersByName: { [name: string]: ItemUpdater } = Object.create(null);
  private readonly defaultUpdater: ItemUpdater = new DegradingItemUpdater(NORMAL_DAILY_RATE);
  private readonly conjuredUpdater: ItemUpdater = new DegradingItemUpdater(CONJURED_DAILY_RATE);

  constructor() {
    this.updatersByName[AGED_BRIE] = new AgedBrieUpdater();
    this.updatersByName[SULFURAS] = new SulfurasUpdater();
    this.updatersByName[BACKSTAGE_PASS] = new BackstagePassUpdater();
  }

  updaterFor(item: Item): ItemUpdater {
    if (item === null || item === undefined) {
      throw new TypeError('An item must not be null.');
    }
    if (item.name === null || item.name === undefined) {
      throw new TypeError('An item must have a name.');
    }

    const updater = this.updatersByName[item.name];
    if (updater) {
      return updater;
    }

    return item.name.indexOf(CONJURED_PREFIX) === 0 ? this.conjuredUpdater : this.defaultUpdater;
  }
}