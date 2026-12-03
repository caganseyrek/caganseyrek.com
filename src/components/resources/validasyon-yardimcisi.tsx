import { CodeBlock } from "../base/code-block";
import { Link } from "../base/link";

export function ValidasyonYardimcisiPage() {
  return (
    <>
      <CodeBlock
        language="typescript"
        options={{
          header: {
            title: "validation.helper.ts",
          },
          expandable: true,
        }}
        code={`import z from "zod";

export type TStringSchemaOptions =
  | { constraintType: "min_max"; maxChars: number; minChars?: number }
  | { constraintType: "exact"; exactChars: number };

export interface IUrlSchemaOptions {
  secureOnly: boolean;
}

export interface INumberSchemaOptions {
  type: "whole_number" | "decimal";
  constraint?: "<0" | "<=0" | ">0" | ">=0";
}

export interface ITimeSchemaOptions {
  includeSeconds: boolean;
}

export class ValidationHelper {
  private constructor() {}

  public static stringSchema(fieldName: string, options?: TStringSchemaOptions) {
    const schema = z.string({ error: \`\${fieldName} should be a string.\` }).trim();

    if (!options) {
      return schema;
    }

    if (options.constraintType === "exact") {
      const { exactChars } = options;
      return schema.length(exactChars, {
        error: \`\${fieldName} should have exactly \${exactChars} characters.\`,
      });
    }

    const { maxChars, minChars = 1 } = options;

    ValidationHelper.numberSchema("minChars", {
      type: "whole_number",
      constraint: ">0",
    }).parse(minChars);

    ValidationHelper.numberSchema("maxChars", {
      type: "whole_number",
      constraint: ">0",
    }).parse(maxChars);

    if (minChars > maxChars) {
      throw new Error("minChars cannot be greater than maxChars.");
    }
    if (minChars === maxChars) {
      throw new Error(
        "minChars and maxChars cannot be equal. Use { constraintType: 'exact' } instead.",
      );
    }

    return schema
      .max(maxChars, { error: \`\${fieldName} must have at most \${maxChars} characters.\` })
      .min(minChars, { error: \`\${fieldName} must have at least \${minChars} character.\` });
  }

  public static uuidSchema(fieldName: string) {
    return ValidationHelper.stringSchema(fieldName).pipe(
      z.uuid({ error: \`\${fieldName} should be a valid UUID.\` }),
    );
  }

  public static emailSchema(fieldName: string) {
    return ValidationHelper.stringSchema(fieldName).pipe(
      z.email({ error: \`\${fieldName} should be a valid e-mail.\` }),
    );
  }

  public static urlSchema(fieldName: string, options?: IUrlSchemaOptions) {
    return ValidationHelper.stringSchema(fieldName).pipe(
      options && options.secureOnly === true
        ? z.url({ protocol: /^https$/, error: \`\${fieldName} should be an URL.\` })
        : z.url({ error: \`\${fieldName} should be an URL.\` }),
    );
  }

  public static numberSchema(fieldName: string, options: INumberSchemaOptions) {
    const baseSchema =
      options.type === "whole_number"
        ? z.int({ error: \`\${fieldName} should be an integer.\` })
        : z.number({ error: \`\${fieldName} should be a number.\` });

    if (!options.constraint) {
      return baseSchema;
    }

    const { constraint } = options;
    if (constraint === "<0") {
      return baseSchema.negative({ error: \`\${fieldName} should have a negative value.\` });
    }
    if (constraint === "<=0") {
      return baseSchema.nonpositive({
        error: \`\${fieldName} should be lesser than or equal to zero.\`,
      });
    }
    if (constraint === ">0") {
      return baseSchema.positive({ error: \`\${fieldName} should have a positive value.\` });
    }
    return baseSchema.nonnegative({
      error: \`\${fieldName} should be greater than or equal to zero.\`,
    });
  }

  public static booleanSchema(fieldName: string) {
    return z
      .union([z.boolean(), z.enum(["true", "false"])], {
        error: \`\${fieldName} should be a boolean.\`,
      })
      .transform((value) => value === true || value === "true");
  }

  public static enumSchema<const TValues extends readonly [string, ...string[]]>(
    fieldName: string,
    values: TValues,
  ) {
    return z.enum(values, {
      error: \`\${fieldName} must be one of: \${values.map((value) => \`'\${value}'\`).join(", ")}\`,
    });
  }

  public static dateSchema(fieldName: string) {
    return z.iso.date({ error: \`\${fieldName} should be a valid date.\` });
  }

  public static timeSchema(fieldName: string, options?: ITimeSchemaOptions) {
    return z.iso.time({
      precision: options && options.includeSeconds === true ? 0 : -1,
      error: \`\${fieldName} should be a valid time.\`,
    });
  }
}`}
      />

      <h2>Genel Bakış</h2>

      <p>
        Bu yardımcı araç, Zod&apos;un sunduğu veri doğrulama (validasyon) fonksiyonlarını daha kolay
        ve tutarlı bir şekilde kullanabilmek için hazırlanmıştır. Sık kullanılan validasyon
        işlemlerini tek bir sınıf altında toplar ve alan adına göre özelleştirilebilen hata
        mesajları oluşturur.
      </p>

      <div className="container">
        <span className="container-title">NOT</span>
        Bu yardımcı araç,{" "}
        <Link
          destination={{ type: "external", url: "https://github.com/colinhacks/zod" }}
          className="text-foreground">
          Zod
        </Link>{" "}
        kütüphanesini kullanır ve Zod&apos;un standart validasyon fonksiyonlarını daha kolay
        kullanılabilecek şekilde soyutlar. Doğrulama işlemleri Zod üzerinden gerçekleştirilir.
      </div>

      <p>
        Metotlar doğrudan Zod şemaları döndürür. Dolayısıyla oluşturulan şemaları yalnızca hazır
        validasyonlarla sınırlı kalmadan kullanabilirsiniz. Şemaları genişletebilir (extend),
        birleştirebilir (union), TypeScript türlerini kullanabilir (infer) veya Zod&apos;un sunduğu
        diğer tüm özelliklerden yararlanabilirsiniz.
      </p>

      <h3>Kullanım</h3>

      <p>
        Yardımcı sınıfı projeye dahil ettikten sonra validasyon şemaları, aşağıdaki şekilde
        kullanılabilir:
      </p>

      <CodeBlock
        language="typescript"
        options={{
          expandable: false,
          initialStates: { initialExpanded: false },
        }}
        code={`import { ValidationHelper } from "path/to/validation.helper.ts";
import { data } from "./some-data.ts";

const userSchema = z.object({
  name: ValidationHelper.stringSchema("Name"),
  email: ValidationHelper.emailSchema("Email"),
  age: ValidationHelper.numberSchema("Age", {
    type: "whole_number",
    constraint: ">=0",
  }),
});

const result = userSchema.safeParse(data);

if (!result.success) {
  console.log(result.error);
}`}
      />

      <p>
        Metotlar doğrudan Zod şemaları döndürdüğünden, her biri bağımsız olarak da kullanılabilir:
      </p>

      <CodeBlock
        language="typescript"
        options={{
          expandable: false,
          initialStates: { initialExpanded: false },
        }}
        code={`import { ValidationHelper } from "path/to/validation.helper.ts";

const name = "John Doe";

const result = ValidationHelper.stringSchema("Name").safeParse(name);

if (!result.success) {
  console.log(result.error);
}`}
      />

      <div className="container">
        <span className="container-title">NOT</span>
        Metotlara parametre olarak verilen alan adları, validasyon başarısız olduğunda oluşturulan
        hata mesajlarında kullanılır. Böylece hangi değerin validasyondan geçemediği anlaşılabilir.
      </div>

      <h3>Metot Seçenekleri</h3>

      <p>
        Bazı validasyon metotları, ek kurallar tanımlamak için isteğe bağlı seçenekler kabul eder.
      </p>

      <ul>
        <li>
          <b>stringSchema</b>
          <ul className="list-[circle]!">
            <li>
              <code>constraintType</code>: Metin uzunluğunun nasıl kontrol edileceğini belirler
              <ul>
                <li>
                  <code>&quot;min_max&quot;</code>: Minimum ve maksimum karakter sınırı uygular.
                </li>
                <li>
                  <code>&quot;exact&quot;</code>: Belirtilen karakter sayısının tam olarak
                  karşılanmasını gerektirir.
                </li>
              </ul>
            </li>
            <li>
              <code>minChars</code>: <code>&quot;min_max&quot;</code> seçeneğiyle kullanılır. Metnin
              sahip olması gereken en az karakter sayısını belirtir. Belirtilmediğinde varsayılan
              değer 1 olur.
            </li>
            <li>
              <code>maxChars</code>: <code>&quot;min_max&quot;</code> seçeneğiyle kullanılır. Metnin
              aşmaması gereken karakter sayısını belirtir.
            </li>
            <li>
              <code>exactChars</code>: <code>&quot;exact&quot;</code> seçeneğiyle kullanılır. Metnin
              tam olarak sahip olması gereken karakter sayısını belirtir.
            </li>
          </ul>
        </li>

        <li>
          <b>numberSchema</b>
          <ul className="list-[circle]!">
            <li>
              <code>type</code>: Sayısal değerin nasıl doğrulanacağını belirler.
              <ul>
                <li>
                  <code>&quot;whole_number&quot;</code>: Tam sayı olmasını gerektirir.
                </li>
                <li>
                  <code>&quot;decimal&quot;</code>: Ondalıklı sayılara da izin verir.
                </li>
              </ul>
            </li>
            <li>
              <code>constraint</code>: Sayısal değerin sıfıra göre sağlaması gereken koşulu
              belirler.
              <ul>
                <li>
                  <code>&quot;&lt;0&quot;</code>: Negatif sayılar.
                </li>
                <li>
                  <code>&quot;&lt;=0&quot;</code>: Sıfır veya negatif sayılar (Pozitif olmayan
                  sayılar).
                </li>
                <li>
                  <code>&quot;&gt;0&quot;</code>: Pozitif sayılar.
                </li>
                <li>
                  <code>&quot;&gt;=0&quot;</code>: Sıfır veya pozitif sayılar (Negatif olmayan
                  sayılar).
                </li>
              </ul>
            </li>
          </ul>
        </li>

        <li>
          <b>urlSchema</b>
          <ul className="list-[circle]!">
            <li>
              <code>secureOnly</code>: &apos;false&apos; olduğunda HTTP ve HTTPS adresleri,
              &apos;true&apos; olduğunda yalnızca HTTPS adresleri kabul edilir.
            </li>
          </ul>
        </li>
      </ul>
    </>
  );
}
