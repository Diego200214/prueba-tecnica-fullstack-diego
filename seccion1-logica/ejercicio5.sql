
-- NOTA: SE USO EL ID QUE SABEMOS QUE ES DE SOFIA Y ES MAS SEGURO POR ID POR EL HECHO DE QUE
-- PUEDEN AVER MUCHAS SOFIAS Y SE PUDE CAMBIAR EL ID POR EL NOMBRE NO HAY PROBLEMA

SELECT 
	CONCAT(ALUM.nombre,' ', ALUM.apellido) AS Nombre_completo,
	ALUM.carrera,
	PREST.fecha_prestamo,
	PREST.entregado,
	LIB.nombre,
	LIB.editorial,
	LIB.dias_limitados_prestamo
FROM Alumnos AS ALUM
JOIN prestamo AS PREST
	ON ALUM.id = PREST.id_alumno
JOIN libro AS LIB
	ON lib.id = PREST.id_libro
WHERE ALUM.id=3 
AND PREST.entregado=false
AND PREST.fecha_prestamo + LIB.dias_limitados_prestamo < DATE '2021-07-30';


