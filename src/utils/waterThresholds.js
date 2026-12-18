
export function evaluatePh(ph) {
  if (ph >= 6.5 && ph <= 8.5) {
    return {
      condition: 'Safe',
      label: 'Safe · Neutral',
      guidance: 'Within BIS IS 10500 safe drinking water limits.',
      safeRangeText: 'Safe: 6.5 – 8.5',
    };
  }

  if (
    (ph >= 6.0 && ph < 6.5) ||
    (ph > 8.5 && ph <= 9.0)
  ) {
    return {
      condition: 'Warning',
      label: 'Warning · Slight Drift',
      guidance: 'Slightly outside ideal pH. Recommend inspection.',
      safeRangeText: 'Safe: 6.5 – 8.5',
    };
  }

  return {
    condition: 'Critical',
    label: 'Critical · Unsafe pH',
    guidance: 'Do not use for drinking until water is treated.',
    safeRangeText: 'Safe: 6.5 – 8.5',
  };
}

export function evaluateTds(tds) {
  if (tds <= 300) {
    return {
      condition: 'Safe',
      label: 'Safe · Excellent',
      guidance: 'Low dissolved solids, clean potable water.',
      safeRangeText: 'Safe: ≤ 500 ppm',
    };
  }

  if (tds <= 500) {
    return {
      condition: 'Warning',
      label: 'Warning · Acceptable',
      guidance: 'Approaching upper limit. Monitor mineral levels.',
      safeRangeText: 'Safe: ≤ 500 ppm',
    };
  }

  return {
    condition: 'Critical',
    label: 'Critical · High TDS',
    guidance: 'Exceeds safe drinking limit (500 ppm). RO/filtration needed.',
    safeRangeText: 'Safe: ≤ 500 ppm',
  };
}

export function evaluateTemperature(temp) {
  if (temp >= 10 && temp <= 32) {
    return {
      condition: 'Safe',
      label: 'Safe · Normal',
      guidance: 'Normal ambient water temperature.',
      safeRangeText: 'Safe: 10°C – 32°C',
    };
  }

  if (temp > 32 && temp <= 36) {
    return {
      condition: 'Warning',
      label: 'Warning · Warm',
      guidance: 'Elevated temperature may encourage microbial growth.',
      safeRangeText: 'Safe: 10°C – 32°C',
    };
  }

  return {
    condition: 'Critical',
    label: 'Critical · High Heat',
    guidance: 'Excessively warm storage. Inspect shading and chlorination.',
    safeRangeText: 'Safe: 10°C – 32°C',
  };
}

export function evaluateWaterLevel(level) {
  if (level >= 45) {
    return {
      condition: 'Safe',
      label: 'Safe · Adequate',
      guidance: 'Sufficient reserve for daily village supply.',
      safeRangeText: 'Safe: ≥ 45%',
    };
  }

  if (level >= 25) {
    return {
      condition: 'Warning',
      label: 'Warning · Low Reserve',
      guidance: 'Schedule pump refill before evening supply.',
      safeRangeText: 'Safe: ≥ 45%',
    };
  }

  return {
    condition: 'Critical',
    label: 'Critical · Very Low',
    guidance: 'Tank nearly empty. Immediate pumping required.',
    safeRangeText: 'Safe: ≥ 45%',
  };
}

export function evaluateMetric(key, value) {
  switch (key) {
    case 'ph':
      return evaluatePh(value);

    case 'tds':
      return evaluateTds(value);

    case 'temperature':
      return evaluateTemperature(value);

    case 'waterLevel':
      return evaluateWaterLevel(value);

    default:
      return evaluatePh(value);
  }
}
