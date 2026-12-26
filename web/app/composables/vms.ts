export type VmStatus = "running" | "stopped"

export type VmDisk = {
  labelKey: string
  gb: number
}

export type VirtualMachine = {
  id: string
  name: string
  status: VmStatus
  cpu: number
  memoryGb: number
  disks: VmDisk[]
  ipv4: string
  ipv6: string
  iso: string | null
  cpuPercent: number
  memoryUsedGb: number
}

export const vmIsos = [
  { value: "debian-13", label: "Debian 13" },
  { value: "ubuntu-24.04", label: "Ubuntu 24.04" },
  { value: "alpine-3.21", label: "Alpine 3.21" },
] as const

function seed(): VirtualMachine[] {
  return [
    {
      id: "router",
      name: "router",
      status: "running",
      cpu: 2,
      memoryGb: 4,
      disks: [
        { labelKey: "vm.boot.label", gb: 32 },
        { labelKey: "vm.data.label", gb: 128 },
      ],
      ipv4: "203.0.113.1",
      ipv6: "2001:db8:1::1",
      iso: null,
      cpuPercent: 11,
      memoryUsedGb: 1.2,
    },
    {
      id: "server",
      name: "server",
      status: "running",
      cpu: 4,
      memoryGb: 16,
      disks: [
        { labelKey: "vm.boot.label", gb: 32 },
        { labelKey: "vm.data.label", gb: 128 },
      ],
      ipv4: "203.0.113.10",
      ipv6: "2001:db8:1::10",
      iso: null,
      cpuPercent: 47,
      memoryUsedGb: 9.4,
    },
  ]
}

export function useVms() {
  const vms = useState<VirtualMachine[]>("vms", seed)

  function find(id: string) {
    return vms.value.find(vm => vm.id === id)
  }

  function update(id: string, patch: Partial<VirtualMachine>) {
    const vm = find(id)
    if (!vm) {
      return
    }

    Object.assign(vm, patch)
  }

  function start(id: string) {
    update(id, { status: "running" })
  }

  function stop(id: string) {
    update(id, { status: "stopped" })
  }

  function restart(id: string) {
    const vm = find(id)
    if (!vm || vm.status !== "running") {
      return
    }

    update(id, { status: "running" })
  }

  function mountIso(id: string, iso: string) {
    update(id, { iso })
  }

  function ejectIso(id: string) {
    update(id, { iso: null })
  }

  return { vms, find, start, stop, restart, mountIso, ejectIso }
}
