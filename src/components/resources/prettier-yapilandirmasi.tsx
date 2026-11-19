import { ExternalLinkIcon } from "lucide-react";

import { CodeBlock } from "@/components/base/code-block";
import { Link } from "@/components/base/link";

export function PrettierYapilandirmasiPage() {
  return (
    <>
      <CodeBlock
        language="json"
        options={{
          header: {
            title: ".prettierrc",
          },
          expandable: true,
        }}
        code={`{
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
  "plugins": [
    "@trivago/prettier-plugin-sort-imports",
    "prettier-plugin-tailwindcss"
  ],
  "importOrder": [
    "^react(?:/.*)?$",
    "^react-dom(?:/.*)?$",
    "<THIRD_PARTY_MODULES>",
    "^@/app(?:/.*)?$",
    "^@/components(?:/.*)?$",
    "^@/lib(?:/.*)?$",
    "^@/data(?:/.*)?$",
    "^@/",
    "^[./]"
  ],
  "importOrderSeparation": true,
  "importOrderSortSpecifiers": true,
  "importOrderGroupNamespaceSpecifiers": true,
  "importOrderCaseInsensitive": true
}`}
      />

      <h2>Genel Bakış</h2>

      <p>
        Prettier, bir kod biçimlendiricisidir ve proje genelinde tutarlı bir kod biçimlendirme
        standardı oluşturmamızı sağlar. Bu yapılandırmada, Prettier&apos;ın standart seçeneklerine
        ek olarak import sıralamasını ve Tailwind CSS sınıflarının otomatik olarak düzenlenmesini
        sağlayan iki eklenti kullanıyoruz.
      </p>

      <ul>
        <li>
          <p>
            <Link
              className="text-foreground font-bold"
              destination={{
                type: "external",
                url: "https://github.com/trivago/prettier-plugin-sort-imports",
              }}>
              @trivago/prettier-plugin-sort-imports
            </Link>
            : Dosyalardaki <code>import</code>&apos;ları belirlenen gruplara ve sıralama kurallarına
            göre otomatik olarak düzenler.
          </p>
        </li>
        <li>
          <p>
            <Link
              className="text-foreground font-bold"
              destination={{
                type: "external",
                url: "https://github.com/tailwindlabs/prettier-plugin-tailwindcss",
              }}>
              prettier-plugin-tailwindcss
            </Link>
            : Tailwind CSS sınıflarını, Tailwind tarafından önerilen sıralama düzenine göre otomatik
            olarak düzenler.
          </p>
        </li>
      </ul>

      <div className="container">
        <span className="container-title">NOT</span>
        Bu yapılandırmadaki tercihler kişisel kod biçimlendirme tercihlerimdir. Kendi projenizin
        ihtiyaçlarına ve tercihlerinize göre dilediğiniz seçenekleri değiştirebilirsiniz.
      </div>

      <h3>Yapılandırma Detayları</h3>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Seçenek</th>
              <th>Değer</th>
              <th>Açıklaması</th>
              <th>Dökümantasyon</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>trailingComma</td>
              <td>all</td>
              <td>Desteklenen tüm yapılarda son öğeden sonra virgül kullanır.</td>
              <td>
                <Link
                  destination={{
                    type: "external",
                    url: "https://prettier.io/docs/options#trailing-commas",
                  }}
                  className="flex gap-1.5 text-nowrap">
                  Prettier Docs <ExternalLinkIcon className="size-4.5" />
                </Link>
              </td>
            </tr>
            <tr>
              <td>printWidth</td>
              <td>100</td>
              <td>Satırların hedef uzunluğunu 100 karakter olarak belirler.</td>
              <td>
                <Link
                  destination={{
                    type: "external",
                    url: "https://prettier.io/docs/options#print-width",
                  }}
                  className="flex gap-1.5 text-nowrap">
                  Prettier Docs <ExternalLinkIcon className="size-4.5" />
                </Link>
              </td>
            </tr>
            <tr>
              <td>useTabs</td>
              <td>false</td>
              <td>Girintilemede tab yerine boşluk kullanır.</td>
              <td>
                <Link
                  destination={{
                    type: "external",
                    url: "https://prettier.io/docs/options#tabs",
                  }}
                  className="flex gap-1.5 text-nowrap">
                  Prettier Docs <ExternalLinkIcon className="size-4.5" />
                </Link>
              </td>
            </tr>
            <tr>
              <td>tabWidth</td>
              <td>2</td>
              <td>Her girintileme seviyesinde iki boşluk kullanır.</td>
              <td>
                <Link
                  destination={{
                    type: "external",
                    url: "https://prettier.io/docs/options#tab-width",
                  }}
                  className="flex gap-1.5 text-nowrap">
                  Prettier Docs <ExternalLinkIcon className="size-4.5" />
                </Link>
              </td>
            </tr>
            <tr>
              <td>singleQuote</td>
              <td>false</td>
              <td>Tek tırnak yerine çift tırnak kullanır.</td>
              <td>
                <Link
                  destination={{
                    type: "external",
                    url: "https://prettier.io/docs/options#quotes",
                  }}
                  className="flex gap-1.5 text-nowrap">
                  Prettier Docs <ExternalLinkIcon className="size-4.5" />
                </Link>
              </td>
            </tr>
            <tr>
              <td>bracketSpacing</td>
              <td>true</td>
              <td>Nesne tanımlamalarında süslü parantezlerin içine boşluk ekler.</td>
              <td>
                <Link
                  destination={{
                    type: "external",
                    url: "https://prettier.io/docs/options#bracket-spacing",
                  }}
                  className="flex gap-1.5 text-nowrap">
                  Prettier Docs <ExternalLinkIcon className="size-4.5" />
                </Link>
              </td>
            </tr>
            <tr>
              <td>bracketSameLine</td>
              <td>true</td>
              <td>
                Çok satırlı JSX açılış etiketlerinde kapanış <code>{">"}</code> karakterini son
                satırda tutar.
              </td>
              <td>
                <Link
                  destination={{
                    type: "external",
                    url: "https://prettier.io/docs/options#bracket-line",
                  }}
                  className="flex gap-1.5 text-nowrap">
                  Prettier Docs <ExternalLinkIcon className="size-4.5" />
                </Link>
              </td>
            </tr>
            <tr>
              <td>arrowParens</td>
              <td>always</td>
              <td>Tek parametreli arrow function ifadelerinde de parantez kullanır.</td>
              <td>
                <Link
                  destination={{
                    type: "external",
                    url: "https://prettier.io/docs/options#arrow-function-parentheses",
                  }}
                  className="flex gap-1.5 text-nowrap">
                  Prettier Docs <ExternalLinkIcon className="size-4.5" />
                </Link>
              </td>
            </tr>
            <tr>
              <td>embeddedLanguageFormatting</td>
              <td>auto</td>
              <td>Desteklenen gömülü dilleri otomatik olarak biçimlendirir.</td>
              <td>
                <Link
                  destination={{
                    type: "external",
                    url: "https://prettier.io/docs/options#embedded-language-formatting",
                  }}
                  className="flex gap-1.5 text-nowrap">
                  Prettier Docs <ExternalLinkIcon className="size-4.5" />
                </Link>
              </td>
            </tr>
            <tr>
              <td>semi</td>
              <td>true</td>
              <td>İfadelerin sonunda noktalı virgül kullanır.</td>
              <td>
                <Link
                  destination={{
                    type: "external",
                    url: "https://prettier.io/docs/options#semicolons",
                  }}
                  className="flex gap-1.5 text-nowrap">
                  Prettier Docs <ExternalLinkIcon className="size-4.5" />
                </Link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Yukarıdaki seçenekler Prettier&apos;ın kendi yapılandırma seçenekleridir. Aşağıdaki
        seçenekler ise import sıralaması için kullanılan{" "}
        <code>@trivago/prettier-plugin-sort-imports</code> eklentisinin yapılandırma seçeneklerini
        ifade eder.
      </p>

      <h2>Sıralama Eklentisi Seçenekleri</h2>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Seçenek</th>
              <th>Değer</th>
              <th>Açıklaması</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>importOrder</td>
              <td>...</td>
              <td>
                Importların hangi gruplara ayrılacağını ve grupların hangi sırayla düzenleneceğini
                belirler. Regex ifadeleri ve özel tanımlayıcılar kullanılabilir.
              </td>
            </tr>
            <tr>
              <td>importOrderSeparation</td>
              <td>true</td>
              <td>Farklı import gruplarının arasına boş satır ekler.</td>
            </tr>
            <tr>
              <td>importOrderSortSpecifiers</td>
              <td>true</td>
              <td>Importlardaki isimlendirilmiş öğeleri alfabetik olarak sıralar.</td>
            </tr>
            <tr>
              <td>importOrderGroupNamespaceSpecifiers</td>
              <td>true</td>
              <td>
                Namespace importlarını (<code>import * as ...</code>) kendi grupları içerisinde üst
                sıralara taşır.
              </td>
            </tr>
            <tr>
              <td>importOrderCaseInsensitive</td>
              <td>true</td>
              <td>Import sıralamasını büyük-küçük harf duyarlılığı olmadan gerçekleştirir.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Mevcut yapılandırmadaki <code>importOrder</code> seçeneğini şu şekilde açıklayabiliriz:
      </p>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Seçenek</th>
              <th>Açıklaması</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>^react(?:/.*)?$</code>
              </td>
              <td>React paketi ve alt modülleri.</td>
            </tr>
            <tr>
              <td>
                <code>^react-dom(?:/.*)?$</code>
              </td>
              <td>React DOM paketi ve alt modülleri.</td>
            </tr>
            <tr>
              <td>
                <code>{`<THIRD_PARTY_MODULES>`}</code>
              </td>
              <td>
                Eklentinin sunduğu özel bir tanımlayıcıdır. importOrder içerisinde kendisinden önce
                tanımlanan regex gruplarıyla eşleşmeyen ve proje dışından yüklenen npm paketlerini
                ifade eder.
              </td>
            </tr>
            <tr>
              <td>
                <code>^@/app(?:/.*)?$</code>
              </td>
              <td>
                <code>@/app</code> dizinindeki importlar.
              </td>
            </tr>
            <tr>
              <td>
                <code className="text-nowrap">^@/components(?:/.*)?$</code>
              </td>
              <td>
                <code>@/components</code> dizinindeki importlar.
              </td>
            </tr>
            <tr>
              <td>
                <code>^@/lib(?:/.*)?$</code>
              </td>
              <td>
                <code>@/lib</code> dizinindeki importlar.
              </td>
            </tr>
            <tr>
              <td>
                <code>^@/data(?:/.*)?$</code>
              </td>
              <td>
                <code>@/data</code> dizinindeki importlar.
              </td>
            </tr>
            <tr>
              <td>
                <code>^@/</code>
              </td>
              <td>
                Yukarıdaki gruplara dahil olmayan, <code>@/</code> ile başlayan importlar.
              </td>
            </tr>
            <tr>
              <td>
                <code>^[./]</code>
              </td>
              <td>
                <code>./</code> ve <code>../</code> ile başlayan importlar.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="container">
        <span className="container-title">NOT</span>
        <code>@/</code> alias gruplarının çalışabilmesi için projenin TypeScript veya bundler
        yapılandırmasında bu alias&apos;ın tanımlanmış olması gerekir.
      </div>
    </>
  );
}
