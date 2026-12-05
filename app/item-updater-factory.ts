import { Item } from './gilded-rose';
import { ItemUpdater } from './item-updater';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { NormalItemUpdater } from './normal-item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';

/**
 * Chooses the ItemUpdater matching an item.
 */
export class ItemUpdaterFactory {
  // No prototype: an item named "constructor" or "toString" must not match an inherited property.
  private readonly updatersByName: { [name: string]: ItemUpdater } = Object.create(null);
  private readonly defaultUpdater: ItemUpdater = new NormalItemUpdater();

  constructor() {
    this.updatersByName[AGED_BRIE] = new AgedBrieUpdater();
    this.updatersByName[SULFURAS] = new SulfurasUpdater();
    this.updatersByName[BACKSTAGE_PASS] = new BackstagePassUpdater();
  }

  updaterFor(item: Item): ItemUpdater {
    return this.updatersByName[item.name] || this.defaultUpdater;
  }
}