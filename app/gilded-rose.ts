export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';

const MAX_QUALITY = 50;
const MIN_QUALITY = 0;
const PASS_DOUBLE_BONUS_BELOW = 11; // sellIn < 11
const PASS_TRIPLE_BONUS_BELOW = 6; // sellIn < 6

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      this.updateItem(item);
    }

    return this.items;
  }

  private updateItem(item: Item): void {
    switch (item.name) {
      case SULFURAS:
        return; // never changes
      case AGED_BRIE:
        this.updateAgedBrie(item);
        return;
      case BACKSTAGE_PASS:
        this.updateBackstagePass(item);
        return;
      default:
        this.updateNormalItem(item);
    }
  }

  private updateNormalItem(item: Item): void {
    this.decreaseQuality(item);
    item.sellIn = item.sellIn - 1;
    if (this.isExpired(item)) {
      this.decreaseQuality(item);
    }
  }

  private updateAgedBrie(item: Item): void {
    this.increaseQuality(item);
    item.sellIn = item.sellIn - 1;
    if (this.isExpired(item)) {
      this.increaseQuality(item);
    }
  }

  private updateBackstagePass(item: Item): void {
    this.increaseQuality(item);
    if (item.sellIn < PASS_DOUBLE_BONUS_BELOW) {
      this.increaseQuality(item);
    }
    if (item.sellIn < PASS_TRIPLE_BONUS_BELOW) {
      this.increaseQuality(item);
    }
    item.sellIn = item.sellIn - 1;
    if (this.isExpired(item)) {
      item.quality = MIN_QUALITY;
    }
  }

  private isExpired(item: Item): boolean {
    return item.sellIn < 0;
  }

  private increaseQuality(item: Item): void {
    if (item.quality < MAX_QUALITY) {
      item.quality = item.quality + 1;
    }
  }

  private decreaseQuality(item: Item): void {
    if (item.quality > MIN_QUALITY) {
      item.quality = item.quality - 1;
    }
  }
}