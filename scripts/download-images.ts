#!/usr/bin/env npx tsx

import { writeFileSync, mkdirSync, existsSync } from 'fs'
import { join } from 'path'

const images = [
  {
    name: 'boswellia-serrata',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKqCjO0y1v6fIQDQ2gebZSBntCrmmNY5xD8ocqwjC_gFo6N0nGsn8ZbO1anOmHesJWuj81qkraSDu9kDR_F59kpZg4eszlor4hgVwiEMUaOT5uO7hc3MFV2MlU45LcL-07BFyPU0qouFiA_Ieo4Z9SnTDmFUDufEviYauusOYJhZKWGXwWOlFhX6KQfZhdwTC_Zjg2qUdWP4u0v0dx8JoCYfeW_zOoYJetZcV_S6GeJhoRZl-t2BuWJlp5E4BiuL3XCAcXXHVsDhE'
  },
  {
    name: 'nirgundi',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBO5Y4wV8QRjygkP-g05dhBOEyqi5Yws70TCrVDqSd2En706sUx2lsbLio0dlRFPj_HvfrEcx3ymtnHULM0BEkADXQU9kspi7tesZNZEFcTW9S585cc0ceLhtwHpiTjkEy4VJoLefUwZ2s7cVOnDfzveR9ee3gdCfF-GUyqOcxW3UraNcwr_F56f-Nks88NEG-wmrjo7CWtfACjwapvBmxmC8pv--Vlv44txXhj6tz_TxFbNK_zjsHhHO0IEkEOj3SupWVcDNPI3XU'
  },
  {
    name: 'malkangni',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEA0SW9g77h11IAUDFcZdkmiB4BjnEqa4TWeEqTrlB1bpgtamlRN0pRrE-xqD-KC0oU3FT5SW0yHKVEjqOhJvBvnddYmUDcRM82aVJfE_14XpnvcMWN1kEFYV6bCfQuHDT2LQcT4tEW_cW4oF3cdOgd0wBUAbRKDIz5idHfVOyVd3pa5KlshHwe7VahpazsyHMOvvNelhwz5-Rh6KDpxNoulkNHzxM-oxxpCcjBiUHd6fOy75fIm1cRvb7p5d6Z4fl-zywnUxWPTY'
  },
  {
    name: 'rosehip',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJrny6nYkQZ3GVTP2sD8R-VYV7YLuIEhstN3u6STSAxNHzMDQGXOscpwajLQOJ835FYPYPf8akzuXuINp71B7KhjOVY7aV-KkOumjGddyXDKiZsz1_6mnXlOqriFajg4cwZPiu6Gf6_11J6EJpPJF2qt9pcOCY2_UBsKuJXMAsIAl1Vh6dIuxxE6BpJ5ZLso76IqtB1R7Yj1dN4dPJSoFszToifUhEzfPnNSDQelt4UAhmspKqS-nMRB2O-SNwHVQzX6LcU8jOu9Q'
  },
  {
    name: 'ginger',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWWlBiL97whK4L7QecTELL1sshKeawFB34GLgVo1n8FdjM4ZAd-luFlamifbbJdz_8OzjsB_wkuqUtFPMVOntST72GLJrmlFpezkz0sAzOop8yULeyo68-KntZ-a8oU0jo_myHlqln4yu7qt2lH4XFxSGH4fPF0wzzacvS0VeUtU6euz9OMp0CH_ebeVs-y0FxQuehUsJtoHaeMawL2ckHO-XkjuBfDCS7SSfy0L79xvgsPhL9SIwFGzClQGqa_eV9qrUzCe8mYIA'
  },
  {
    name: 'hadjod',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_yJ1CM6FpdIVe1UPpYGrCMeSArKV43mapkmhwi2nCLZxYs7-5kGYWIaKtX5hWlp7Sp4QEjrPjlyNpoMqWxN3Z4ZlpNFp2Qk4sBy_wAsNmixMFF0_Jet6whJvOkjUiCL25EvGe9AYMbq9-Cr-lHNSjj53lgYu-J9D74ajFRXHRv6xSOpibYakK7SroH7NBEQyUlvFHa8X57wqdXItgJ-EvwUVKKXmucX-jnfvgGUa63g9kMr6euGysM7CYfiBfruiJvUVde5InLFI'
  },
  {
    name: 'fenugreek',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFs3nRQ4EGyR4gNBeKXlipvFx3FKz4rTQKyhanxms0UBTFwnUR8-NQyiAfnd-EfrCFtlKqYMDvCBeC3vQwD_LuXyLyJQmv6GhbP5ATy9zHkwV6nuWcm-N4is6774oDabZQbHTSQbY9t2QnNkXuqtiOQ8H8s1z3k76svrmPn7G-g44qk10RyqSCh4eY5RrC38-RD9Pk4bqdlJ_fIskrsUVDs6zU-6--fULttxuGT5LobDrnpxdlISCVq8ovFXYEKJ2NX8T5PZptmzg'
  },
  {
    name: 'ashwagandha',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsrARNPYPPowsFluaKur1E40iZyPyz7M1uqOV9UbY0Ntl_0RAC6uAEBZNW1Nk-gPpsKDZLssMV55AOPUBMCOQQU1BMCyz7Vka1IiBapYj7fTn_doiKa-ESaIc7TZNvjW2n1O2-c2MZVXxGFE6lODEpYOyXCI9Yo1JkiBSHRpeUff5OnlNSIDity6LCERxtbDw6z-Nh9w8tKMDzVJZt0QVrE-xCRUpE7lMJ3VK2krBU9FjQ2f3G62wwu7NCyNxvvzKmdpu2yIQuoDc'
  },
  {
    name: 'bamboo',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClkvztZ8Xlvc94bFLW8Mqwr6U85Rkjf4SSwBYRazdy059xbwMz6YW4oKJm6cGkRLVRdnyCzigEP7l_I0zOTmpXb2ljh33NaGhbz3YZbu6ItxUYNtOJcIxN0S5IAUFppuybjbP-2b5k1bF5CPMYU7qOiTyeBXuCQc1AbcrWwZ7tBby9P7ZNS2uUR3ZwE5CAdbWXD4GmtssYa7eqz0lZeksujIecuyzrAxK8C8ZajQMQysO3jignmQrt8CXrfF2AS2-pdmuSI6wAiBI'
  },
  {
    name: 'rasna',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-Y3YN6eHHa5p-BTGlBChxKzzmE98PXAJNHe4H2wYtVTsXIvmO1FjzWiJPdIooEtgHIOqW0L_aEkHwxbm2L7br8yzjIf3oMJ1aanE8PVvgw6i8n3KEpSCa_fzBNfnRer5dK7ZGrCDWHeHj8ZlB5ZgLllGQetlft0Jh97snWB3-IhVOlxjgT-w83DkX8H27cZlj8HSse8l7sZWBswtrDUp8m7alocDtanDwwO998w-yIN6vaUvX8K-97erdtJUxLEflI_tcLroxQmI'
  }
]

const publicDir = join(process.cwd(), 'public', 'ingredients')

async function downloadImage(url: string): Promise<Buffer | null> {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    })
    if (!response.ok) {
      console.error(`Failed to download: ${response.status} ${response.statusText}`)
      return null
    }
    const arrayBuffer = await response.arrayBuffer()
    return Buffer.from(arrayBuffer)
  } catch (error) {
    console.error(`Error downloading ${url}:`, error)
    return null
  }
}

async function main() {
  // Create directory
  if (!existsSync(publicDir)) {
    mkdirSync(publicDir, { recursive: true })
    console.log(`Created directory: ${publicDir}`)
  }

  console.log(`Downloading ${images.length} images...`)

  for (const img of images) {
    console.log(`\nDownloading ${img.name}...`)
    const buffer = await downloadImage(img.url)

    if (buffer) {
      const filePath = join(publicDir, `${img.name}.png`)
      writeFileSync(filePath, buffer)
      console.log(`✅ Saved: ${filePath} (${(buffer.length / 1024).toFixed(1)} KB)`)
    } else {
      console.log(`❌ Failed to download ${img.name}`)
    }
  }

  console.log('\n✅ Download complete!')
  console.log(`Images saved to: ${publicDir}`)
}

main().catch(console.error)