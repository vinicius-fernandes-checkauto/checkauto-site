import { describe, expect, it } from "vitest";

import {
	companyProfileSchema,
	profileSchema,
} from "~/domains/account/utils/account.schema";

const values = {
	phone: "(11) 91111-1111",
	zip: "02000-000",
	street: "Rua Nova",
	number: "200",
	complement: "",
	district: "Bairro",
	city: "São Paulo",
	state: "SP" as const,
	marketing: false,
	responsibleName: "",
	responsibleEmail: "",
	responsiblePhone: "",
	site: "",
};

describe("profileSchema", () => {
	it("no PF, não exige o contato da empresa", () => {
		expect(profileSchema.safeParse(values).success).toBe(true);
	});
});

describe("companyProfileSchema", () => {
	it("no PJ, exige nome, e-mail e telefone do contato", () => {
		const result = companyProfileSchema.safeParse(values);

		expect(result.success).toBe(false);
		expect(result.error?.issues.map((issue) => issue.path[0])).toEqual([
			"responsibleName",
			"responsibleEmail",
			"responsiblePhone",
		]);
	});

	it("aceita o contato preenchido, com site opcional", () => {
		const result = companyProfileSchema.safeParse({
			...values,
			responsibleName: " Contato Teste ",
			responsibleEmail: " contato@exemplo.com ",
			responsiblePhone: "(11) 92222-2222",
		});

		expect(result.data).toMatchObject({
			responsibleName: "Contato Teste",
			responsibleEmail: "contato@exemplo.com",
			site: "",
		});
	});
});
