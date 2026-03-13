/**
 * SortLib — бібліотека сортування числових масивів
 * Лабораторна робота №4
 */

const SortLib = (() => {

  // ── Допоміжні утиліти ────────────────────────────────────────────────────

  /**
   * Готує масив до сортування:
   *  - повертає копію, щоб не мутувати оригінал
   *  - витягує та рахує undefined-елементи (sparse)
   *  - повертає { data, undefinedCount, undefinedIndices }
   */
  function prepareArray(arr) {
    const undefinedIndices = [];
    const data = [];

    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === undefined) {
        undefinedIndices.push(i);
      } else {
        data.push(arr[i]);
      }
    }

    return { data, undefinedCount: undefinedIndices.length, undefinedIndices };
  }

  /**
   * Формує фінальний результат і рядок статистики
   */
  function buildResult(methodName, sortedData, undefinedCount, ascending, comparisons, swaps) {
    const result = [...sortedData];
    // undefined завжди в кінці
    for (let i = 0; i < undefinedCount; i++) result.push(undefined);

    return {
      sorted: result,
      stats: {
        method: methodName,
        order: ascending ? 'зростання' : 'спадання',
        length: result.length,
        undefinedCount,
        comparisons,
        swaps,
      }
    };
  }

  /**
   * Компаратор
   */
  function cmp(a, b, ascending) {
    return ascending ? a - b : b - a;
  }

  // ── 1. Сортування обміном (Bubble Sort) ──────────────────────────────────

  function bubbleSort(arr, ascending = true) {
    const { data, undefinedCount, undefinedIndices } = prepareArray(arr);
    const n = data.length;
    let comparisons = 0, swaps = 0;

    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      for (let j = 0; j < n - i - 1; j++) {
        comparisons++;
        if (cmp(data[j], data[j + 1], ascending) > 0) {
          [data[j], data[j + 1]] = [data[j + 1], data[j]];
          swaps++;
          swapped = true;
        }
      }
      if (!swapped) break;
    }

    return buildResult('Bubble Sort (обмін)', data, undefinedCount, ascending, comparisons, swaps);
  }

  // ── 2. Сортування мінімальних елементів (Selection Sort) ─────────────────

  function selectionSort(arr, ascending = true) {
    const { data, undefinedCount, undefinedIndices } = prepareArray(arr);
    const n = data.length;
    let comparisons = 0, swaps = 0;

    for (let i = 0; i < n - 1; i++) {
      let extremeIdx = i;
      for (let j = i + 1; j < n; j++) {
        comparisons++;
        if (cmp(data[j], data[extremeIdx], ascending) < 0) {
          extremeIdx = j;
        }
      }
      if (extremeIdx !== i) {
        [data[i], data[extremeIdx]] = [data[extremeIdx], data[i]];
        swaps++;
      }
    }

    return buildResult('Selection Sort (мінімальних елементів)', data, undefinedCount, ascending, comparisons, swaps);
  }

  // ── 3. Сортування вставками (Insertion Sort) ──────────────────────────────

  function insertionSort(arr, ascending = true) {
    const { data, undefinedCount } = prepareArray(arr);
    const n = data.length;
    let comparisons = 0, swaps = 0;

    for (let i = 1; i < n; i++) {
      const key = data[i];
      let j = i - 1;
      while (j >= 0) {
        comparisons++;
        if (cmp(data[j], key, ascending) > 0) {
          data[j + 1] = data[j];
          swaps++;
          j--;
        } else {
          break;
        }
      }
      data[j + 1] = key;
    }

    return buildResult('Insertion Sort (вставок)', data, undefinedCount, ascending, comparisons, swaps);
  }

  // ── 4. Сортування Шелла (Shell Sort) ─────────────────────────────────────

  function shellSort(arr, ascending = true) {
    const { data, undefinedCount } = prepareArray(arr);
    const n = data.length;
    let comparisons = 0, swaps = 0;

    // Послідовність Кнута: 1, 4, 13, 40, 121 ...
    let gap = 1;
    while (gap < Math.floor(n / 3)) gap = gap * 3 + 1;

    while (gap >= 1) {
      for (let i = gap; i < n; i++) {
        const key = data[i];
        let j = i;
        while (j >= gap) {
          comparisons++;
          if (cmp(data[j - gap], key, ascending) > 0) {
            data[j] = data[j - gap];
            swaps++;
            j -= gap;
          } else {
            break;
          }
        }
        data[j] = key;
      }
      gap = Math.floor((gap - 1) / 3);
    }

    return buildResult('Shell Sort (Шелла)', data, undefinedCount, ascending, comparisons, swaps);
  }

  // ── 5. Сортування Хоара (Quick Sort) ─────────────────────────────────────

  function quickSort(arr, ascending = true) {
    const { data, undefinedCount } = prepareArray(arr);
    let comparisons = 0, swaps = 0;

    function partition(a, low, high) {
      // медіана трьох як pivot
      const mid = Math.floor((low + high) / 2);
      if (cmp(a[low], a[mid], ascending) > 0) { [a[low], a[mid]] = [a[mid], a[low]]; swaps++; }
      if (cmp(a[low], a[high], ascending) > 0) { [a[low], a[high]] = [a[high], a[low]]; swaps++; }
      if (cmp(a[mid], a[high], ascending) > 0) { [a[mid], a[high]] = [a[high], a[mid]]; swaps++; }
      const pivot = a[mid];
      [a[mid], a[high - 1]] = [a[high - 1], a[mid]]; swaps++;

      let i = low, j = high - 1;
      while (true) {
        comparisons++; while (cmp(a[++i], pivot, ascending) < 0) comparisons++;
        comparisons++; while (cmp(a[--j], pivot, ascending) > 0) comparisons++;
        if (i >= j) break;
        [a[i], a[j]] = [a[j], a[i]]; swaps++;
      }
      [a[i], a[high - 1]] = [a[high - 1], a[i]]; swaps++;
      return i;
    }

    function qsort(a, low, high) {
      if (high - low < 10) {
        // insertion sort для малих підмасивів
        for (let i = low + 1; i <= high; i++) {
          const key = a[i]; let j = i - 1;
          while (j >= low) {
            comparisons++;
            if (cmp(a[j], key, ascending) > 0) { a[j + 1] = a[j]; swaps++; j--; } else break;
          }
          a[j + 1] = key;
        }
        return;
      }
      const p = partition(a, low, high);
      qsort(a, low, p - 1);
      qsort(a, p + 1, high);
    }

    if (data.length > 1) qsort(data, 0, data.length - 1);

    return buildResult('Quick Sort (Хоара)', data, undefinedCount, ascending, comparisons, swaps);
  }

  // ── Публічний API ─────────────────────────────────────────────────────────
  return { bubbleSort, selectionSort, insertionSort, shellSort, quickSort };

})();
