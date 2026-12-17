---
title: Validasyon Yardımcısı
description: Farklı veri türleri için hazır Zod doğrulama şemaları oluşturan yardımcı sınıf
type: Yardımcı Kod
stack:
  - TypeScript
lastUpdatedAt: 2026-17-12
---

```typescript {header:{title:"validation.helper.ts"},expandable:true}
import z from "zod";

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
    const schema = z.string({ error: `${fieldName} should be a string.` }).trim();

    if (!options) {
      return schema;
    }

    if (options.constraintType === "exact") {
      const { exactChars } = options;
      return schema.length(exactChars, {
        error: `\${fieldName} should have exactly \${exactChars} characters.`,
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
      .max(maxChars, { error: `\${fieldName} must have at most \${maxChars} characters.` })
      .min(minChars, { error: `\${fieldName} must have at least \${minChars} character.` });
  }

  public static uuidSchema(fieldName: string) {
    return ValidationHelper.stringSchema(fieldName).pipe(
      z.uuid({ error: `\${fieldName} should be a valid UUID.` }),
    );
  }

  public static emailSchema(fieldName: string) {
    return ValidationHelper.stringSchema(fieldName).pipe(
      z.email({ error: `\${fieldName} should be a valid e-mail.` }),
    );
  }

  public static urlSchema(fieldName: string, options?: IUrlSchemaOptions) {
    return ValidationHelper.stringSchema(fieldName).pipe(
      options && options.secureOnly === true
        ? z.url({ protocol: /^https$/, error: `\${fieldName} should be an URL.` })
        : z.url({ error: `\${fieldName} should be an URL.` }),
    );
  }

  public static numberSchema(fieldName: string, options: INumberSchemaOptions) {
    const baseSchema =
      options.type === "whole_number"
        ? z.int({ error: `\${fieldName} should be an integer.` })
        : z.number({ error: `\${fieldName} should be a number.` });

    if (!options.constraint) {
      return baseSchema;
    }

    const { constraint } = options;
    if (constraint === "<0") {
      return baseSchema.negative({ error: `\${fieldName} should have a negative value.` });
    }
    if (constraint === "<=0") {
      return baseSchema.nonpositive({
        error: `\${fieldName} should be lesser than or equal to zero.`,
      });
    }
    if (constraint === ">0") {
      return baseSchema.positive({ error: `\${fieldName} should have a positive value.` });
    }
    return baseSchema.nonnegative({
      error: `\${fieldName} should be greater than or equal to zero.`,
    });
  }

  public static booleanSchema(fieldName: string) {
    return z
      .union([z.boolean(), z.enum(["true", "false"])], {
        error: `\${fieldName} should be a boolean.`,
      })
      .transform((value) => value === true || value === "true");
  }

  public static enumSchema<const TValues extends readonly [string, ...string[]]>(
    fieldName: string,
    values: TValues,
  ) {
    return z.enum(values, {
      error: `\${fieldName} must be one of: \${values.map((value) => `'\${value}'`).join(", ")}`,
    });
  }

  public static dateSchema(fieldName: string) {
    return z.iso.date({ error: `\${fieldName} should be a valid date.` });
  }

  public static timeSchema(fieldName: string, options?: ITimeSchemaOptions) {
    return z.iso.time({
      precision: options && options.includeSeconds === true ? 0 : -1,
      error: `\${fieldName} should be a valid time.`,
    });
  }
}
```

## Genel Bakış

Bu yardımcı araç, Zod'un sunduğu veri doğrulama (validasyon) fonksiyonlarını daha kolay ve tutarlı bir şekilde kullanabilmek için hazırlanmıştır. Sık kullanılan validasyon işlemlerini tek bir sınıf altında toplar ve alan adına göre özelleştirilebilen hata mesajları oluşturur.

:::callout
Bu yardımcı araç, [Zod](https://github.com/colinhacks/zod) kütüphanesini kullanır ve Zod'un standart validasyon fonksiyonlarını daha kolay kullanılabilecek şekilde soyutlar. Doğrulama işlemleri Zod üzerinden gerçekleştirilir.
:::

Metotlar doğrudan Zod şemaları döndürür. Dolayısıyla oluşturulan şemaları yalnızca hazır validasyonlarla sınırlı kalmadan kullanabilirsiniz. Şemaları genişletebilir (extend), birleştirebilir (union), TypeScript türlerini kullanabilir (infer) veya Zod'un sunduğu diğer tüm özelliklerden yararlanabilirsiniz.

### Kullanım

Yardımcı sınıfı projeye dahil ettikten sonra validasyon şemaları, aşağıdaki şekilde kullanılabilir:

```typescript {expandable:false,initialExpanded:false}
import { ValidationHelper } from "path/to/validation.helper.ts";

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
}
```

Metotlar doğrudan Zod şemaları döndürdüğünden, her biri bağımsız olarak da kullanılabilir:

```typescript {expandable:false,initialExpanded:false}
import { ValidationHelper } from "path/to/validation.helper.ts";

const name = "John Doe";

const result = ValidationHelper.stringSchema("Name").safeParse(name);

if (!result.success) {
  console.log(result.error);
}
```

:::callout
Metotlara parametre olarak verilen alan adları, validasyon başarısız olduğunda oluşturulan hata mesajlarında kullanılır. Böylece hangi değerin validasyondan geçemediği anlaşılabilir.
:::

### Metot Seçenekleri

Bazı validasyon metotları, ek kurallar tanımlamak için isteğe bağlı seçenekler kabul eder.

- **stringSchema**
  - `constraintType`: Metin uzunluğunun nasıl kontrol edileceğini belirler.
    - `"min_max"`: Minimum ve maksimum karakter sınırı uygular.
    - `"exact"`: Belirtilen karakter sayısının tam olarak karşılanmasını gerektirir.
  - `minChars`: `"min_max"` seçeneğiyle kullanılır. Metnin sahip olması gereken en az karakter sayısını belirtir. Belirtilmediğinde varsayılan değer 1 olur.
  - `maxChars`: `"min_max"` seçeneğiyle kullanılır. Metnin aşmaması gereken karakter sayısını belirtir.
  - `exactChars`: `"exact"` seçeneğiyle kullanılır. Metnin tam olarak sahip olması gereken karakter sayısını belirtir.
- **numberSchema**
  - `type`: Sayısal değerin nasıl doğrulanacağını belirler.
    - `"whole_number"`: Tam sayı olmasını gerektirir.
    - `"decimal"`: Ondalıklı sayılara da izin verir.
  - `constraint`: Sayısal değerin sıfıra göre sağlaması gereken koşulu belirler.
    - `"<0"`: Negatif sayılar.
    - `"<=0"`: Sıfır veya negatif sayılar (Pozitif olmayan sayılar).
    - `">0"`: Pozitif sayılar.
    - `">=0"`: Sıfır veya pozitif sayılar (Negatif olmayan sayılar).
- **urlSchema**
  - `secureOnly`: "false" olduğunda HTTP ve HTTPS adresleri, "true" olduğunda yalnızca HTTPS adresleri kabul edilir.
