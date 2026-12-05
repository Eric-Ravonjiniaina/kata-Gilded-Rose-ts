# Gilded Rose

This is the Gilded Rose kata in TypeScript.

## Getting started

Install dependencies

```sh
npm install
```

## Run the unit tests from the Command-Line

There are two unit test frameworks to choose from, Jest and Mocha.

```sh
npm run test:jest
```

To run all tests in watch mode

```sh
npm run test:jest:watch
```

Mocha

```sh
npm run test:mocha
```


## Run the TextTest fixture from the Command-Line

_You may need to install `ts-node`_

```sh
npx ts-node test/golden-master-text-test.ts
```

Or with number of days as args:
```sh
npx ts-node test/golden-master-text-test.ts 10
```

You should make sure the command shown above works when you execute it in a terminal before trying to use TextTest (see below).


## Run the TextTest approval test that comes with this project

There are instructions in the [TextTest Readme](../texttests/README.md) for setting up TextTest. You will need to specify the Python executable and interpreter in [config.gr](../texttests/config.gr). Uncomment these lines:

    executable:${TEXTTEST_HOME}/python/texttest_fixture.py
    interpreter:python


## Refactoring notes

`GildedRose.updateQuality()` was a deeply nested `if` block. It has been refactored step by step,
with the tests always green, then the Conjured feature was added. The tests use Jest (`npm run test:jest`).
+
### Safety net

- `test/jest/gilded-rose.spec.ts` - characterization tests, one behavior per test.
- `test/jest/golden-master.spec.ts` - compares 3690 item scenarios over 3 days with `test/golden-master.txt`,
  generated from the original code. Regenerate it only for an intended behavior change:
  `GOLDEN_UPDATE=1 npx jest golden-master`

### Design

- `ItemUpdater` - strategy: how one kind of item is updated.
- `BaseItemUpdater` - template method: quality of the day, `sellIn` decreases, then the expired adjustment.
  The quality bounds (0 and 50) live in one place.
- `DegradingItemUpdater` - normal items (rate 1) and Conjured items (rate 2).
- `AgedBrieUpdater`, `BackstagePassUpdater`, `SulfurasUpdater` - one class per special rule.
- `ItemUpdaterFactory` - picks the updater from the item name (items starting with `Conjured` are conjured).

Adding a new kind of item means adding one class and one line in the factory.

### Invalid input

A `null` inventory is rejected by the `GildedRose` constructor. A `null` item or an item without a name
is rejected by `updateQuality()`. All of them raise a `TypeError`.