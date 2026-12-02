import { FormEvent, useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { Link, useNavigate, useParams } from "react-router-dom";
import { notificationService } from "../../../../../core/error/services/notification.service";
import { Message } from "../../../../../shared/components/message/Message";
import { UserMapper } from "../../mappers/user.mapper";
import { User } from "../../models/User";
import { userService } from "../../services/user.service";
import "./UserForm.css";

type FieldName =
  | "name"
  | "email"
  | "telephone"
  | "zipCode"
  | "street"
  | "number"
  | "neighborhood"
  | "city"
  | "state";

export function UserForm() {
  const [user, setUser] = useState(new User());
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const navigate = useNavigate();
  const { userId } = useParams();
  const [loading, setLoading] = useState(Boolean(userId));
  const [loadFailed, setLoadFailed] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setUser(new User());
    setTouched({});
    setLoadFailed(false);
    setLoading(Boolean(userId));

    const loadUser = async () => {
      if (!userId) return;
      try {
        const data = await userService.findById(userId);
        if (!cancelled) setUser(UserMapper.toModel(data));
      } catch {
        if (!cancelled) setLoadFailed(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadUser();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const setField = (field: "name" | "email" | "telephone", value: string) => {
    setUser(new User({ ...user, [field]: value }));
  };

  const setAddressField = (field: keyof User["address"], value: string) => {
    setUser(
      new User({ ...user, address: { ...user.address, [field]: value } }),
    );
  };

  const touch = (field: FieldName) => setTouched({ ...touched, [field]: true });
  const required = (value?: string) => !value?.trim();
  const invalid =
    required(user.name) ||
    user.name.trim().length < 3 ||
    user.name.trim().length > 60 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email.trim()) ||
    ![10, 11].includes(user.telephone.replace(/\D/g, "").length) ||
    user.address.zipCode.replace(/\D/g, "").length !== 8 ||
    required(user.address.street) ||
    required(user.address.number) ||
    required(user.address.neighborhood) ||
    required(user.address.city) ||
    !/^[A-Z]{2}$/.test(user.address.state);

  const formatTelephone = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 2) return digits ? `(${digits}` : "";
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    const prefixEnd = digits.length === 10 ? 6 : 7;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, prefixEnd)}-${digits.slice(prefixEnd)}`;
  };

  const formatZipCode = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 8);
    return digits.length > 5
      ? `${digits.slice(0, 5)}-${digits.slice(5)}`
      : digits;
  };

  const save = async (event: FormEvent) => {
    event.preventDefault();
    if (loading || loadFailed || saving) return;
    if (invalid) {
      setTouched({
        name: true,
        email: true,
        telephone: true,
        zipCode: true,
        street: true,
        number: true,
        neighborhood: true,
        city: true,
        state: true,
      });
      return;
    }

    setSaving(true);
    try {
      if (user.id != null) {
        await userService.update(UserMapper.toUpdateDTO(user));
        navigate("/users/");
        notificationService.add({
          severity: "success",
          detail: "Usuário atualizado com sucesso!",
        });
      } else {
        await userService.insert(UserMapper.toInsertDTO(user));
        navigate("/users/");
        notificationService.add({
          severity: "success",
          detail: "Usuário cadastrado com sucesso!",
        });
      }
    } catch {
      // O erro já foi tratado pelo interceptor.
    } finally {
      setSaving(false);
    }
  };

  const requiredMessage = (field: FieldName, value?: string) =>
    touched[field] && required(value);

  return (
    <div className="user-form-container">
      <div className="user-card">
        {loading && <p aria-live="polite">Carregando usuário...</p>}
        {loadFailed && (
          <p className="text-danger" role="alert">
            Não foi possível carregar o usuário.
          </p>
        )}
        <form onSubmit={save} noValidate>
          <fieldset disabled={loading || loadFailed || saving}>
            <div className="col-12 mb-3">
              <h1>Dados do Usuário</h1>
            </div>
            <div className="row g-3 user-form-inputs">
              <div className="col-12 col-lg-6">
                <label className="form-label-custom" htmlFor="user-name">
                  Nome *
                </label>
                <InputText
                  id="user-name"
                  placeholder="Nome"
                  value={user.name}
                  maxLength={60}
                  onChange={(e) => setField("name", e.target.value)}
                  onBlur={() => touch("name")}
                  className="form-control"
                />
                <Message
                  visible={requiredMessage("name", user.name)}
                  text="Informe o nome completo do usuário"
                />
                <Message
                  visible={
                    !!touched.name &&
                    !!user.name &&
                    (user.name.trim().length < 3 ||
                      user.name.trim().length > 60)
                  }
                  text="O nome deve ter entre 3 e 60 caracteres"
                />
              </div>
              <div className="col-12 col-lg-6">
                <label className="form-label-custom" htmlFor="user-email">
                  E-mail *
                </label>
                <InputText
                  id="user-email"
                  placeholder="E-mail"
                  type="email"
                  value={user.email}
                  onChange={(e) => setField("email", e.target.value)}
                  onBlur={() => touch("email")}
                  className="form-control"
                />
                <Message
                  visible={requiredMessage("email", user.email)}
                  text="Informe o e-mail do usuário"
                />
                <Message
                  visible={
                    !!touched.email &&
                    !!user.email &&
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email.trim())
                  }
                  text="Informe um e-mail válido"
                />
              </div>
              <div className="col-12 col-lg-6">
                <label className="form-label-custom" htmlFor="user-telephone">
                  Telefone *
                </label>
                <InputText
                  id="user-telephone"
                  placeholder="Telefone"
                  value={formatTelephone(user.telephone)}
                  onChange={(e) =>
                    setField(
                      "telephone",
                      e.target.value.replace(/\D/g, "").slice(0, 11),
                    )
                  }
                  onBlur={() => touch("telephone")}
                  className="form-control"
                />
                <Message
                  visible={requiredMessage("telephone", user.telephone)}
                  text="Informe o telefone do usuário"
                />
                <Message
                  visible={
                    !!touched.telephone &&
                    !!user.telephone &&
                    ![10, 11].includes(user.telephone.length)
                  }
                  text="Informe um telefone com DDD e 10 ou 11 dígitos"
                />
              </div>
              <div className="col-12 col-lg-3">
                <label className="form-label-custom" htmlFor="user-zipCode">
                  CEP *
                </label>
                <InputText
                  id="user-zipCode"
                  placeholder="CEP"
                  value={formatZipCode(user.address.zipCode)}
                  onChange={(e) =>
                    setAddressField(
                      "zipCode",
                      e.target.value.replace(/\D/g, "").slice(0, 8),
                    )
                  }
                  onBlur={() => touch("zipCode")}
                  className="form-control"
                />
                <Message
                  visible={requiredMessage("zipCode", user.address.zipCode)}
                  text="Informe o CEP"
                />
                <Message
                  visible={
                    !!touched.zipCode &&
                    !!user.address.zipCode &&
                    user.address.zipCode.length !== 8
                  }
                  text="Informe um CEP com 8 dígitos"
                />
              </div>
              <div className="col-12 col-lg-6">
                <label className="form-label-custom" htmlFor="user-street">
                  Rua *
                </label>
                <InputText
                  id="user-street"
                  placeholder="Rua"
                  value={user.address.street}
                  onChange={(e) => setAddressField("street", e.target.value)}
                  onBlur={() => touch("street")}
                  className="form-control"
                />
                <Message
                  visible={requiredMessage("street", user.address.street)}
                  text="Informe a rua do usuário"
                />
              </div>
              <div className="col-12 col-lg-3">
                <label className="form-label-custom" htmlFor="user-number">
                  Número *
                </label>
                <InputText
                  id="user-number"
                  placeholder="Número"
                  value={user.address.number}
                  onChange={(e) => setAddressField("number", e.target.value)}
                  onBlur={() => touch("number")}
                  className="form-control"
                />
                <Message
                  visible={requiredMessage("number", user.address.number)}
                  text="Informe o número"
                />
              </div>
              <div className="col-12 col-lg-6">
                <label className="form-label-custom" htmlFor="user-complement">
                  Complemento
                </label>
                <InputText
                  id="user-complement"
                  placeholder="Complemento"
                  value={user.address.complement || ""}
                  onChange={(e) =>
                    setAddressField("complement", e.target.value)
                  }
                  className="form-control"
                />
              </div>
              <div className="col-12 col-lg-6">
                <label
                  className="form-label-custom"
                  htmlFor="user-neighborhood"
                >
                  Bairro *
                </label>
                <InputText
                  id="user-neighborhood"
                  placeholder="Bairro"
                  value={user.address.neighborhood}
                  onChange={(e) =>
                    setAddressField("neighborhood", e.target.value)
                  }
                  onBlur={() => touch("neighborhood")}
                  className="form-control"
                />
                <Message
                  visible={requiredMessage(
                    "neighborhood",
                    user.address.neighborhood,
                  )}
                  text="Informe o bairro"
                />
              </div>
              <div className="col-12 col-lg-6">
                <label className="form-label-custom" htmlFor="user-city">
                  Cidade *
                </label>
                <InputText
                  id="user-city"
                  placeholder="Cidade"
                  value={user.address.city}
                  onChange={(e) => setAddressField("city", e.target.value)}
                  onBlur={() => touch("city")}
                  className="form-control"
                />
                <Message
                  visible={requiredMessage("city", user.address.city)}
                  text="Informe a cidade"
                />
              </div>
              <div className="col-12 col-lg-3">
                <label className="form-label-custom" htmlFor="user-state">
                  UF *
                </label>
                <InputText
                  id="user-state"
                  placeholder="UF"
                  maxLength={2}
                  value={user.address.state}
                  onChange={(e) =>
                    setAddressField("state", e.target.value.toUpperCase())
                  }
                  onBlur={() => touch("state")}
                  className="form-control"
                />
                <Message
                  visible={requiredMessage("state", user.address.state)}
                  text="Informe a UF"
                />
                <Message
                  visible={
                    !!touched.state &&
                    !!user.address.state &&
                    !/^[A-Z]{2}$/.test(user.address.state)
                  }
                  text="Informe a UF com duas letras"
                />
              </div>
            </div>
            <div className="user-form-buttons mt-4">
              <button
                type="submit"
                disabled={invalid || loading || loadFailed || saving}
                className="btn btn-primary user-form-button"
              >
                {saving ? "SALVANDO..." : "SALVAR"}
              </button>
              <Link to="/users/">
                <button
                  type="button"
                  className="btn btn-outline-danger user-form-button"
                >
                  CANCELAR
                </button>
              </Link>
            </div>
          </fieldset>
        </form>
      </div>
    </div>
  );
}
