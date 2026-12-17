---
title: Prettier Yapılandırması
description: Kod biçimlendirmesini tutarlı hâle getirmek için hazır yapılandırma
type: Yapılandırma
stack:
  - TypeScript
  - JavaScript
lastUpdatedAt: 2026-17-12
---

```json {header:{title:".prettierrc"},expandable:true}
{
  "trailingComma": "all",
  "printWidth": 100,
  "useTabs": false,
  "tabWidth": 2,
  "singleQuote": false,
  "bracketSpacing": true,
  "bracketSameLine": true,
  "arrowParens": "always",
  "embeddedLanguageFormatting": "auto",
  "semi": true,
  "plugins": ["@trivago/prettier-plugin-sort-imports", "prettier-plugin-tailwindcss"],
  "importOrder": [
    "^react(?:/.*)?$",
    "^react-dom(?:/.*)?$",
    "<THIRD_PARTY_MODULES>",
    "^@/components(?:/.*)?$",
    "^@/",
    "^[./]"
  ],
  "importOrderSeparation": true,
  "importOrderSortSpecifiers": true,
  "importOrderGroupNamespaceSpecifiers": true,
  "importOrderCaseInsensitive": true
}
```

## Genel Bakış

Prettier, bir kod biçimlendiricisidir ve proje genelinde tutarlı bir kod biçimlendirme standardı oluşturmamızı sağlar. Bu yapılandırmada, Prettier'in standart seçeneklerine ek olarak import sıralamasını ve Tailwind CSS sınıflarının otomatik olarak düzenlenmesini sağlayan iki eklenti kullanıyoruz.

- [@trivago/prettier-plugin-sort-imports](https://github.com/trivago/prettier-plugin-sort-imports): Dosyalardaki `import`'ları belirlenen gruplara ve sıralama kurallarına göre otomatik olarak düzenler.
- [prettier-plugin-tailwindcss](https://github.com/tailwindlabs/prettier-plugin-tailwindcss): Tailwind CSS sınıflarını, Tailwind tarafından önerilen sıralama düzenine göre otomatik olarak düzenler.

:::callout
Bu yapılandırmadaki tercihler kişisel kod biçimlendirme tercihlerimdir. Kendi projenizin
ihtiyaçlarına ve tercihlerinize göre dilediğiniz seçenekleri değiştirebilirsiniz.
:::

### Yapılandırma Detayları

| Seçenek                    | Açıklama                                                                        | Detaylı Bilgi                                                             |
| -------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| trailingComma              | Desteklenen tüm yapılarda son öğeden sonra virgül kullanır.                     | [Prettier](https://prettier.io/docs/options#trailing-commas)              |
| printWidth                 | Satırların hedef uzunluğunu 100 karakter olarak belirler.                       | [Prettier](https://prettier.io/docs/options#print-width)                  |
| useTabs                    | Girintilemede tab yerine boşluk kullanır.                                       | [Prettier](https://prettier.io/docs/options#tabs)                         |
| tabWidth                   | Her girintileme seviyesinde iki boşluk kullanır.                                | [Prettier](https://prettier.io/docs/options#tab-width)                    |
| singleQuote                | Tek tırnak yerine çift tırnak kullanır.                                         | [Prettier](https://prettier.io/docs/options#quotes)                       |
| bracketSpacing             | Nesne tanımlamalarında süslü parantezlerin içine boşluk ekler.                  | [Prettier](https://prettier.io/docs/options#bracket-spacing)              |
| bracketSameLine            | Çok satırlı JSX açılış etiketlerinde kapanış `>` karakterini son satırda tutar. | [Prettier](https://prettier.io/docs/options#bracket-line)                 |
| arrowParens                | Tek parametreli arrow function ifadelerinde de parantez kullanır.               | [Prettier](https://prettier.io/docs/options#arrow-function-parentheses)   |
| embeddedLanguageFormatting | Desteklenen gömülü dilleri otomatik olarak biçimlendirir.                       | [Prettier](https://prettier.io/docs/options#embedded-language-formatting) |
| semi                       | İfadelerin sonunda noktalı virgül kullanır.                                     | [Prettier](https://prettier.io/docs/options#semicolons)                   |

Yukarıdaki seçenekler Prettier'in kendi yapılandırma seçenekleridir. Aşağıdaki seçenekler ise import sıralaması için kullanılan `prettier-plugin-sort-imports` eklentisinin yapılandırma seçeneklerini ifade eder.

## Sıralama Eklentisi Seçenekleri

| Seçenek                             | Açıklaması                                                                                                                                          |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| importOrder                         | Importların hangi gruplara ayrılacağını ve grupların hangi sırayla düzenleneceğini belirler. Regex ifadeleri ve özel tanımlayıcılar kullanılabilir. |
| importOrderSeparation               | Farklı import gruplarının arasına boş satır ekler.                                                                                                  |
| importOrderSortSpecifiers           | Importlardaki isimlendirilmiş öğeleri alfabetik olarak sıralar.                                                                                     |
| importOrderGroupNamespaceSpecifiers | Namespace importlarını (`import * as ...`) kendi grupları içerisinde üst sıralara taşır.                                                            |
| importOrderCaseInsensitive          | Import sıralamasını büyük-küçük harf duyarlılığı olmadan gerçekleştirir.                                                                            |

Mevcut yapılandırmadaki `importOrder` seçeneğini şu şekilde açıklayabiliriz:

| Seçenek                  | Açıklaması                                                                                                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `^react(?:/.*)?$`        | React paketi ve alt modülleri.                                                                                                                                                     |
| `^react-dom(?:/.*)?$`    | React DOM paketi ve alt modülleri.                                                                                                                                                 |
| `<THIRD_PARTY_MODULES>`  | Eklentinin sunduğu özel bir tanımlayıcıdır. importOrder içerisinde kendisinden önce tanımlanan regex gruplarıyla eşleşmeyen ve proje dışından yüklenen npm paketlerini ifade eder. |
| `^@/app(?:/.*)?$`        | `@/app` dizinindeki importlar.                                                                                                                                                     |
| `^@/components(?:/.*)?$` | `@/components` dizinindeki importlar.                                                                                                                                              |
| `^@/`                    | Yukarıdaki gruplara dahil olmayan, `@/` ile başlayan importlar.                                                                                                                    |
| `^[./]`                  | `./` ve `../` ile başlayan importlar.                                                                                                                                              |

:::callout
`@/` alias gruplarının çalışabilmesi için projenin TypeScript veya bundler yapılandırmasında bu
alias'ın tanımlanmış olması gerekir.
:::
