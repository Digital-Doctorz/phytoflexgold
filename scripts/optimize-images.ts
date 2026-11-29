#!/usr/bin/env npx tsx

import { readdirSync, existsSync, statSync, mkdirSync } from 'fs'
import { join } from 'path'
import sharp from 'sharp'

const inputDir = join(process.cwd(), 'public', 'ingredients')
const outputDir = join(process.cwd(), 'public', 'ingredients', 'optimized')

async function optimizeImages() {
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true })
  }

  const files = readdirSync(inputDir).filter(f => f.endsWith('.png'))

  console.log(`Optimizing ${files.length} images...`)

  for (const file of files) {
    const inputPath = join(inputDir, file)
    const name = file.replace('.png', '')

    const stats = statSync(inputPath)
    console.log(`\nProcessing ${file} (${(stats.size / 1024).toFixed(1)} KB)...`)

    try {
      // WebP - high quality
      const webpPath = join(outputDir, `${name}.webp`)
      await sharp(inputPath)
        .webp({ quality: 85, effort: 6 })
        .toFile(webpPath)
      const webpStats = statSync(webpPath)
      console.log(`  ✅ WebP: ${webpPath} (${(webpStats.size / 1024).toFixed(1)} KB, ${((1 - webpStats.size / stats.size) * 100).toFixed(1)}% smaller)`)

      // AVIF - high quality
      const avifPath = join(outputDir, `${name}.avif`)
      await sharp(inputPath)
        .avif({ quality: 70, effort: 9 })
        .toFile(avifPath)
      const avifStats = statSync(avifPath)
      console.log(`  ✅ AVIF: ${avifPath} (${(avifStats.size / 1024).toFixed(1)} KB, ${((1 - avifStats.size / stats.size) * 100).toFixed(1)}% smaller)`)

      // Also create optimized PNG
      const pngPath = join(outputDir, `${name}.png`)
      await sharp(inputPath)
        .png({ compressionLevel: 9, adaptiveFiltering: true })
        .toFile(pngPath)
      const pngStats = statSync(pngPath)
      console.log(`  ✅ PNG: ${pngPath} (${(pngStats.size / 1024).toFixed(1)} KB, ${((1 - pngStats.size / stats.size) * 100).toFixed(1)}% smaller)`)

    } catch (error) {
      console.error(`  ❌ Error processing ${file}:`, error)
    }
  }

  console.log('\n✅ Optimization complete!')
  console.log(`Optimized images saved to: ${outputDir}`)
}

optimizeImages().catch(console.error)