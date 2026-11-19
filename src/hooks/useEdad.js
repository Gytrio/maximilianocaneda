import { useMemo } from "react";

/* Parsea "YYYY-MM-DD" a mano: new Date(string) lo lee como UTC y corre un dia segun la zona. */
const partesDeFecha = (fechaNacimiento) => {
    if (fechaNacimiento instanceof Date) {
        if (Number.isNaN(fechaNacimiento.getTime())) {
            return null;
        }

        return {
            anio: fechaNacimiento.getFullYear(),
            mes: fechaNacimiento.getMonth() + 1,
            dia: fechaNacimiento.getDate(),
        };
    }

    if (typeof fechaNacimiento !== "string") {
        return null;
    }

    const trozos = fechaNacimiento.trim().split("-");
    if (trozos.length !== 3) {
        return null;
    }

    const [anio, mes, dia] = trozos.map(Number);
    if (!Number.isInteger(anio) || !Number.isInteger(mes) || !Number.isInteger(dia)) {
        return null;
    }

    if (mes < 1 || mes > 12 || dia < 1 || dia > 31) {
        return null;
    }

    return { anio, mes, dia };
};

/* Devuelve la edad cumplida al dia de hoy, o null si la fecha no sirve. */
export default function useEdad(fechaNacimiento) {
    return useMemo(() => {
        const nacimiento = partesDeFecha(fechaNacimiento);
        if (!nacimiento) {
            return null;
        }

        const hoy = new Date();
        let edad = hoy.getFullYear() - nacimiento.anio;

        /* Si todavia no llego el cumpleaños de este anio, falta uno. */
        const mesHoy = hoy.getMonth() + 1;
        if (mesHoy < nacimiento.mes || (mesHoy === nacimiento.mes && hoy.getDate() < nacimiento.dia)) {
            edad -= 1;
        }

        return edad < 0 ? null : edad;
    }, [fechaNacimiento]);
}
