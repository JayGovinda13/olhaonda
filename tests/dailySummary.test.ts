import assert from 'node:assert/strict'
import test from 'node:test'
import type { Forecast, HourPoint } from '../supabase/functions/_shared/core/openMeteo.ts'
import { ALL_SPOTS } from '../supabase/functions/_shared/core/spots.ts'
import { dailySummary, dirName } from '../supabase/functions/_shared/core/summary.ts'

const DATE = '2026-12-10'
const spot = ALL_SPOTS.find((s) => s.id === 'gua-tombo-palanque')!

/** dia parecido com o de 10/12 em Tombo - Palanque: swell de sul, vento fraco de leste */
function sampleForecast(longRange = false): Forecast {
  const hours: HourPoint[] = Array.from({ length: 24 }, (_, h) => ({
    time: `${DATE}T${String(h).padStart(2, '0')}:00`,
    waveHeight: 1.3,
    waveDirection: 170,
    wavePeriod: 9,
    swellHeight: 1.0,
    swellDirection: 178,
    swellPeriod: 10,
    swellPeakPeriod: 10,
    swell2Height: 0.9,
    swell2Direction: 107,
    swell2Period: 5,
    windWaveHeight: 0.2,
    windWaveDirection: 90,
    windWavePeriod: 3,
    waterTemp: 25,
    seaLevel: 0.6 * Math.cos(((h - 2.4) / 12.4) * 2 * Math.PI),
    windSpeed: h < 12 ? 4 : 9,
    windDirection: h < 12 ? 88 : 91,
    windGusts: 14,
    airTemp: 26,
    weatherCode: 53,
    rainChance: 94,
    rain: 0.4,
    cloudCover: 90,
    uv: 3,
    longRange,
    tideModeled: false,
  }))
  return {
    hours,
    sun: [{ date: DATE, sunrise: `${DATE}T05:10`, sunset: `${DATE}T18:45`, weatherCode: 53, tMax: 29, tMin: 23, rainChance: 94, rainSum: 4, uvMax: 5, windMax: 14 }],
    fetchedAt: 0,
  } as Forecast
}

test('abre com o dia numa frase e mantém o título que o fórum reconhece', () => {
  const s = dailySummary(spot, sampleForecast(), DATE)!
  assert.match(s.title, /^Previsão [^:]+: /)
  assert.match(s.title, /swell de sul$/)
  const first = s.body.split('\n')[0]
  assert.match(first, /^Ondas de \d,\d a \d,\d m, com .+\. Swell de sul com 10 s de período\.$/)
})

test('detalhes em listas, direções por extenso e sem jargão de energia', () => {
  const s = dailySummary(spot, sampleForecast(), DATE)!
  for (const h of ['**Ondas na arrebentação**', '**Swell**', '**Vento**', '**Maré**', '**Tempo:**']) assert.ok(s.body.includes(h), h)
  assert.ok(s.body.includes('- Principal: 1,0 m, 10 s, de sul (178°)'))
  assert.ok(s.body.includes('- Secundário: 0,9 m, 5 s, de leste (107°)'))
  assert.ok(s.body.includes('- Manhã: pouco vento, 4 km/h de leste'))
  assert.match(s.body, /- Tarde: maral lateral fraco, 9 km\/h de leste|- Tarde: .+ fraco, 9 km\/h de leste/)
  assert.ok(!s.body.includes('kJ'))
  assert.ok(!s.body.includes('•'))
  assert.ok(s.body.endsWith('Como está o mar aí? Conte nas respostas: isso ajuda a calibrar a previsão.'))
})

test('avisa quando é previsão de longo prazo', () => {
  assert.ok(!dailySummary(spot, sampleForecast(), DATE)!.body.includes('longo prazo'))
  assert.ok(dailySummary(spot, sampleForecast(true), DATE)!.body.includes('*Previsão de longo prazo'))
})

test('direções por extenso em 8 pontos', () => {
  assert.equal(dirName(0), 'norte')
  assert.equal(dirName(178), 'sul')
  assert.equal(dirName(107), 'leste')
  assert.equal(dirName(130), 'sudeste')
  assert.equal(dirName(-45), 'noroeste')
})
