// LEGACY AngularJS 1.8 version — the "before" side of the upgrade showcase.
// Original, written for this showcase (not taken from any employer or client project).
angular.module('ticketsApp', [])

  .service('TicketService', function () {
    var tickets = [
      { id: 1, title: 'Login page slow', priority: 'high', done: false },
      { id: 2, title: 'Typo in footer', priority: 'low', done: true },
      { id: 3, title: 'Export to Excel fails', priority: 'medium', done: false },
    ];
    var nextId = 4;
    this.list = function () { return tickets; };
    this.add = function (title, priority) {
      tickets.push({ id: nextId++, title: title, priority: priority, done: false });
    };
    this.toggle = function (t) { t.done = !t.done; };
    this.remove = function (t) { tickets.splice(tickets.indexOf(t), 1); };
  })

  .filter('priorityLabel', function () {
    var labels = { high: '🔴 High', medium: '🟠 Medium', low: '🟢 Low' };
    return function (p) { return labels[p] || p; };
  })

  .controller('TicketsCtrl', ['$scope', 'TicketService', function ($scope, TicketService) {
    $scope.tickets = TicketService.list();
    $scope.newTitle = '';
    $scope.newPriority = 'medium';
    $scope.showDone = true;

    // Recomputed on every digest cycle
    $scope.openCount = function () {
      return $scope.tickets.filter(function (t) { return !t.done; }).length;
    };
    $scope.visible = function (t) { return $scope.showDone || !t.done; };
    $scope.add = function () {
      if (!$scope.newTitle.trim()) return;
      TicketService.add($scope.newTitle.trim(), $scope.newPriority);
      $scope.newTitle = '';
    };
    $scope.toggle = TicketService.toggle;
    $scope.remove = TicketService.remove;
  }]);
