(() => {
  "use strict";

  const rooms = [
    {
      id: "executiva",
      name: "Sala Executiva",
      type: "Encontros estratégicos",
      capacity: 12,
      image: "imagens/sala-executiva.jpg",
      description: "Um espaço reservado para decisões importantes e conversas que pedem foco.",
      equipment: ["Tela 4K", "Videoconferência", "Quadro branco"],
      resources: ["Mesa ampla para 12 pessoas", "Câmera e microfones integrados", "Café e água disponíveis"]
    },
    {
      id: "colaborativa",
      name: "Sala Colaborativa",
      type: "Ideias em movimento",
      capacity: 8,
      image: "imagens/sala-colaborativa.jpg",
      description: "Luz natural e tecnologia simples para colocar boas ideias em prática.",
      equipment: ["TV com HDMI", "Videoconferência", "Wi-Fi"],
      resources: ["Mesa de trabalho para 8 pessoas", "Conexão para apresentação", "Persianas com controle de luz"]
    },
    {
      id: "criativa",
      name: "Sala Criativa",
      type: "Brainstorming e oficinas",
      capacity: 6,
      image: "imagens/sala-criativa.jpg",
      description: "Um ambiente descontraído para desenhar possibilidades e construir em conjunto.",
      equipment: ["Quadro branco", "Kit de notas", "Tela 4K"],
      resources: ["Quadro para anotações e planejamento", "Materiais de apoio para dinâmica", "Layout flexível"]
    },
    {
      id: "diretoria",
      name: "Sala Diretoria",
      type: "Reuniões reservadas",
      capacity: 10,
      image: "imagens/sala-diretoria.jpg",
      description: "Privacidade, conforto e uma vista inspiradora para reuniões de liderança.",
      equipment: ["Tela de apresentação", "Sistema de áudio", "Videoconferência"],
      resources: ["Mesa para até 10 participantes", "Sistema de apresentação sem fio", "Isolamento acústico"]
    }
  ];

  const dateOffset = (days) => {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() + days);
    return date.toISOString().slice(0, 10);
  };

  let reservations = [
    { id: "r-1", roomId: "executiva", person: "João Silva", date: dateOffset(1), time: "09:00", status: "Confirmada" },
    { id: "r-2", roomId: "colaborativa", person: "Mariana Costa", date: dateOffset(1), time: "11:00", status: "Pendente" },
    { id: "r-3", roomId: "criativa", person: "Pedro Almeida", date: dateOffset(2), time: "14:00", status: "Confirmada" },
    { id: "r-4", roomId: "diretoria", person: "Ana Martins", date: dateOffset(3), time: "10:00", status: "Cancelada" },
    { id: "r-5", roomId: "executiva", person: "Lucas Ferreira", date: dateOffset(4), time: "15:00", status: "Confirmada" }
  ];

  const roomsGrid = document.getElementById("roomsGrid");
  const tableBody = document.getElementById("reservationsTableBody");
  const reservationModalElement = document.getElementById("reservationModal");
  const detailsModalElement = document.getElementById("roomDetailsModal");
  const deleteModalElement = document.getElementById("deleteModal");
  const successModalElement = document.getElementById("successModal");
  const reservationModal = bootstrap.Modal.getOrCreateInstance(reservationModalElement);
  const detailsModal = bootstrap.Modal.getOrCreateInstance(detailsModalElement);
  const deleteModal = bootstrap.Modal.getOrCreateInstance(deleteModalElement);
  const successModal = bootstrap.Modal.getOrCreateInstance(successModalElement);
  let pendingDeleteId = null;

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);

  const initials = (name) => name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  const formatDate = (dateString) => {
    const [year, month, day] = dateString.split("-").map(Number);
    return new Intl.DateTimeFormat("pt-BR").format(new Date(year, month - 1, day));
  };

  function renderRooms() {
    roomsGrid.innerHTML = rooms.map((room) => `
      <div class="col-sm-6 col-xl-3">
        <article class="room-card">
          <div class="room-photo-wrap">
            <img class="room-photo" src="${room.image}" alt="Interior da ${escapeHtml(room.name)}" loading="lazy">
            <span class="room-capacity"><i class="bi bi-people" aria-hidden="true"></i> Até ${room.capacity} pessoas</span>
          </div>
          <div class="room-card-body">
            <p class="room-type">${escapeHtml(room.type)}</p>
            <h3>${escapeHtml(room.name)}</h3>
            <p class="room-description">${escapeHtml(room.description)}</p>
            <div class="room-equipment" aria-label="Equipamentos disponíveis">
              ${room.equipment.map((item) => `<span class="equipment-chip">${escapeHtml(item)}</span>`).join("")}
            </div>
            <div class="room-card-actions">
              <button class="btn btn-details" type="button" data-action="details" data-room-id="${room.id}"><i class="bi bi-info-circle me-1" aria-hidden="true"></i>Detalhes</button>
              <button class="btn btn-brand" type="button" data-action="reserve" data-room-id="${room.id}">Reservar</button>
            </div>
          </div>
        </article>
      </div>
    `).join("");
  }

  function renderReservations() {
    if (reservations.length === 0) {
      tableBody.innerHTML = '<tr><td colspan="6" class="py-5 text-center text-secondary">Nenhuma reserva nesta sessão. Escolha uma sala para começar.</td></tr>';
      return;
    }
    const statusClass = { Confirmada: "status-confirmada", Pendente: "status-pendente", Cancelada: "status-cancelada" };
    tableBody.innerHTML = reservations.map((reservation) => {
      const room = rooms.find((item) => item.id === reservation.roomId);
      const roomName = room ? room.name : "Sala";
      return `
        <tr>
          <td><span class="reservation-room">${escapeHtml(roomName)}</span></td>
          <td><span class="reservation-person"><span class="person-avatar" aria-hidden="true">${escapeHtml(initials(reservation.person))}</span>${escapeHtml(reservation.person)}</span></td>
          <td>${formatDate(reservation.date)}</td>
          <td>${escapeHtml(reservation.time)}</td>
          <td><span class="badge status-badge ${statusClass[reservation.status] || "status-pendente"}">${escapeHtml(reservation.status)}</span></td>
          <td class="text-end"><button class="btn-delete" type="button" data-action="delete" data-reservation-id="${escapeHtml(reservation.id)}" aria-label="Excluir reserva de ${escapeHtml(roomName)} de ${escapeHtml(reservation.person)}"><i class="bi bi-trash3" aria-hidden="true"></i></button></td>
        </tr>
      `;
    }).join("");
  }

  roomsGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const room = rooms.find((item) => item.id === button.dataset.roomId);
    if (!room) return;

    if (button.dataset.action === "reserve") {
      document.getElementById("reservationRoomId").value = room.id;
      document.getElementById("reservationRoomName").textContent = room.name;
      const form = document.getElementById("reservationForm");
      form.reset();
      form.classList.remove("was-validated");
      document.getElementById("reservationRoomId").value = room.id;
      document.getElementById("reservationRoomName").textContent = room.name;
      const dateInput = document.getElementById("reservationDate");
      dateInput.min = dateOffset(0);
      dateInput.value = dateOffset(1);
      reservationModal.show();
    } else if (button.dataset.action === "details") {
      document.getElementById("roomDetailsTitle").textContent = room.name;
      document.getElementById("detailsDescription").textContent = room.description;
      const image = document.getElementById("detailsImage");
      image.src = room.image;
      image.alt = `Foto ampliada da ${room.name}`;
      document.getElementById("detailsEquipment").innerHTML = room.equipment.map((item) => `<span class="equipment-chip">${escapeHtml(item)}</span>`).join("");
      document.getElementById("detailsResources").innerHTML = room.resources.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
      detailsModal.show();
    }
  });

  document.getElementById("reservationForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    form.classList.add("was-validated");
    if (!form.checkValidity()) {
      form.querySelector(":invalid")?.focus();
      return;
    }

    const formData = new FormData(form);
    const room = rooms.find((item) => item.id === formData.get("roomId"));
    if (!room) return;
    const requester = String(formData.get("requesterName")).trim();
    const date = String(formData.get("date"));
    const time = String(formData.get("time"));
    const bookingId = `r-${Date.now()}`;
    reservations.unshift({ id: bookingId, roomId: room.id, person: requester, date, time, status: "Confirmada" });
    renderReservations();

    document.getElementById("successMessage").textContent = `${room.name} em ${formatDate(date)}, às ${time}, está na agenda de ${requester}.`;
    reservationModal.hide();
    window.setTimeout(() => successModal.show(), 250);
  });

  tableBody.addEventListener("click", (event) => {
    const button = event.target.closest('button[data-action="delete"]');
    if (!button) return;
    pendingDeleteId = button.dataset.reservationId;
    const reservation = reservations.find((item) => item.id === pendingDeleteId);
    if (!reservation) return;
    const room = rooms.find((item) => item.id === reservation.roomId);
    document.getElementById("deleteReservationSummary").textContent = `${room ? room.name : "Sala"} · ${reservation.person} · ${formatDate(reservation.date)}`;
    deleteModal.show();
  });

  document.getElementById("confirmDeleteButton").addEventListener("click", () => {
    if (!pendingDeleteId) return;
    reservations = reservations.filter((item) => item.id !== pendingDeleteId);
    pendingDeleteId = null;
    renderReservations();
    deleteModal.hide();
  });

  deleteModalElement.addEventListener("hidden.bs.modal", () => { pendingDeleteId = null; });

  document.getElementById("contactForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    form.classList.add("was-validated");
    if (!form.checkValidity()) {
      form.querySelector(":invalid")?.focus();
      return;
    }
    document.getElementById("contactFeedback").textContent = "Mensagem registrada neste protótipo. Obrigado!";
    form.reset();
    form.classList.remove("was-validated");
  });

  document.getElementById("currentYear").textContent = new Date().getFullYear();
  renderRooms();
  renderReservations();
})();
